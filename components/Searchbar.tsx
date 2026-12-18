"use client";

import { scrapeAndStoreProduct } from "@/lib/actions";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { normalizeProductUrl } from "@/lib/product-url";

const Searchbar = () => {
  const [searchPrompt, setSearchPrompt] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLoading) return;
    setMessage("");
    try {
      normalizeProductUrl(searchPrompt);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Enter a valid product link.",
      );
      return;
    }

    try {
      setIsLoading(true);

      // Scrape the product page
      const product = await scrapeAndStoreProduct(searchPrompt);
      if (product?.id) router.push(`/products/${product.id}`);
      else
        setMessage(
          "The product could not be read. Please try another product page.",
        );
    } catch (error) {
      setMessage(
        "Product tracking is temporarily unavailable. Please try again later.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="flex flex-wrap gap-4 mt-12" onSubmit={handleSubmit}>
      <input
        type="url"
        required
        aria-label="Amazon product URL"
        maxLength={2048}
        value={searchPrompt}
        onChange={(e) => setSearchPrompt(e.target.value)}
        placeholder="Enter product link"
        className="searchbar-input"
      />

      <button
        type="submit"
        className="searchbar-btn"
        disabled={!searchPrompt.trim() || isLoading}
      >
        {isLoading ? "Searching..." : "Search"}
      </button>
      <p className="w-full text-sm text-gray-600" role="status">
        {message}
      </p>
    </form>
  );
};

export default Searchbar;
