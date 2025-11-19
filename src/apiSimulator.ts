import { NetworkError, DataError } from "./errors"

interface Product {
    id : number
    name : string
    price: number
}

interface Review {
    reviewer : string
    rating : number
    comment : string
}

interface SalesReport{
    productId : number,
    totalSales : number,
    unitSold : number,
    averagePrice : number
}

export const fetchProductCatalog = (): Promise<Product[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve([
            { id: 1, name: "Laptop", price: 1200 },
            { id: 2, name: "Headphones", price: 200 },
        ]);
        } else {
        reject(new NetworkError("Failed to fetch product catalog"));
        }
    }, 1000);
    });
};

export const fetchProductReviews = (productId:number): Promise<Review[]>=> {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve([
            { reviewer: "A", rating: 5, comment: "Good" },
            { reviewer: "B", rating: 4, comment: "Excellent" },
        ]);
        } else {
        reject(new NetworkError("Failed to fetch product catalog"));
        }
    }, 1500);
    });
};

export const fetchSalesReport = (): Promise<SalesReport[]> => {
    return new Promise((resolve , reject) =>{
        setTimeout(() =>{
            if (Math.random() < 0.85) {
            resolve([
          { productId: 1, totalSales: 15200, unitSold: 89, averagePrice: 170.8 },
          { productId: 2, totalSales: 30000, unitSold: 200, averagePrice: 150.0 },
        ]);
            }else{
                reject("Failed to fetch sales report")
            }
        }, 1000)
    })
}
