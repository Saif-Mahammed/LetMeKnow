"use server";

import { revalidatePath } from "next/cache";
import { normalizeProductUrl } from "../product-url";
import Product from "../models/product.model";
import { connectToDB } from "../mongoose";
import { scrapeAmazonProduct } from "../scraper";
import { getAveragePrice, getHighestPrice, getLowestPrice } from "../utils";
import { User } from "@/types";
import { generateEmailBody, sendEmail } from "../nodemailer";

export async function scrapeAndStoreProduct(productUrl: string) {
  if (!productUrl) return;

  try {
    await connectToDB();

    const scrapedProduct = await scrapeAmazonProduct(
      normalizeProductUrl(productUrl),
    );

    if (!scrapedProduct) return;

    let product = scrapedProduct;

    const existingProduct = await Product.findOne({ url: scrapedProduct.url });

    if (existingProduct) {
      const updatedPriceHistory: any = [
        ...existingProduct.priceHistory,
        { price: scrapedProduct.currentPrice },
      ];

      product = {
        ...scrapedProduct,
        priceHistory: updatedPriceHistory,
        lowestPrice: getLowestPrice(updatedPriceHistory),
        highestPrice: getHighestPrice(updatedPriceHistory),
        averagePrice: getAveragePrice(updatedPriceHistory),
      };
    }

    const newProduct = await Product.findOneAndUpdate(
      { url: scrapedProduct.url },
      product,
      { upsert: true, new: true },
    );

    revalidatePath(`/products/${newProduct._id}`);
    return { id: String(newProduct._id) };
  } catch (error: any) {
    throw new Error(`Failed to create/update product: ${error.message}`);
  }
}

export async function getProductById(productId: string) {
  try {
    await connectToDB();

    const product = await Product.findOne({ _id: productId });

    if (!product) return null;

    return product;
  } catch (error) {
    console.log(error);
  }
}

export async function getAllProducts() {
  if (!process.env.MONGODB_URI) return [];
  try {
    await connectToDB();

    const products = await Product.find();

    return products;
  } catch (error) {
    console.log(error);
  }
}

export async function getSimilarProducts(productId: string) {
  try {
    await connectToDB();

    const currentProduct = await Product.findById(productId);

    if (!currentProduct) return null;

    const similarProducts = await Product.find({
      _id: { $ne: productId },
    }).limit(3);

    return similarProducts;
  } catch (error) {
    console.log(error);
  }
}

export async function addUserEmailToProduct(
  productId: string,
  userEmail: string,
) {
  if (typeof productId !== "string" || !/^[a-f0-9]{24}$/i.test(productId))
    throw new Error("Invalid product.");
  if (
    typeof userEmail !== "string" ||
    userEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)
  )
    throw new Error("Enter a valid email address.");
  try {
    await connectToDB();
    const product = await Product.findById(productId);
    if (!product) throw new Error("Product unavailable.");
    const email = userEmail.trim().toLowerCase();
    const exists = product.users.some(
      (user: User) => user.email.toLowerCase() === email,
    );
    if (!exists) {
      const emailContent = await generateEmailBody(product, "WELCOME");
      await sendEmail(emailContent, [email]);
      product.users.push({ email });
      await product.save();
    }
    return { success: true };
  } catch {
    throw new Error(
      "Price tracking could not be started. Please try again later.",
    );
  }
}
