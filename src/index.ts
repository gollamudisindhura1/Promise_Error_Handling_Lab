import {fetchProductCatalog, fetchProductReviews, fetchSalesReport} from "./apiSimulator";

import {NetworkError, DataError} from "./errors";

console.log("E_COMMERCE DASBOARD...");

fetchProductCatalog()
.then(products => {
    if (products.length ===0 )
    console.log(`Found ${products.length} products:\n`);
    products.forEach(p => console.log(`  • ${p.name} — $${p.price}`));
    console.log("");

    // Get reviews for first product
    const firstId = products[0]?.id ?? 1;
    return fetchProductReviews(firstId);
})

.then(reviews => {
    console.log("Customer Reviews:");
    reviews.forEach((r) => console.log(` ${r.rating} stars — ${r.reviewer}: "${r.comment}"`));
    console.log("");

    return fetchSalesReport();
  })
  .then(report => {
    console.log("SALES REPORT");
   report.forEach((report) => {  
      console.log(`Product ID: ${report.productId}`);
      console.log(`   Total Revenue: $${report.totalSales.toLocaleString()}`);
      console.log(`   Units Sold: ${report.unitSold}`);
      console.log(`   Average Price: $${report.averagePrice.toFixed(2)}`);
      console.log("");
    });
  })
  .catch(error => {
    console.error("ERROR OCCURRED:");
    if (error instanceof NetworkError) {
      console.error("Network Error:", error.message);
    } else if (error instanceof DataError) {
      console.error("Data Error:", error.message);
    } else {
      console.error("Unknown Error:", error);
    }
    console.log("Please check your connection and try again later.");
  })
  .finally(() => {
    console.log("Dashboard session finished.");
  });
