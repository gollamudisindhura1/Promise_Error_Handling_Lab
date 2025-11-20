import { fetchProductCatalog } from "./apiSimulator";
async function retryPromise<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      const result = await fn();
      console.log(`Success on attempt ${i + 1}!`);
      return result;
    } catch (error) {
      if (i === retries - 1) throw error;
      console.log(`Attempt ${i + 1} failed. Retrying in ${delay}ms...`);
      await new Promise(res => setTimeout(res, delay));
    }
  }
  throw new Error("Unreachable");
}

console.log("RETRY CHALLENGE STARTED\n");

retryPromise(fetchProductCatalog, 5, 1500)
  .then(products => {
    console.log("Products loaded successfully!");
    products.forEach(p => console.log(`   • ${p.name} — $${p.price}`));
  })
  .catch(err => {
    console.error("All retries failed:", err.message);
  });