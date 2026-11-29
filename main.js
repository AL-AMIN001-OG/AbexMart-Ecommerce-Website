let cart = JSON.parse(localStorage.getItem("cart")) || []
let apiProducts =  []
let currentDetailProduct = null;
let currentDetailSource = "";
const container = document.querySelector(".features");
if (container) {  
fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {
    apiProducts = data;
    data.filter(product =>![5,8,6].includes(product.id)).forEach(product=>{  
    container.innerHTML += ` 
    <div class="product-card" data-id="${product.id}">
      <img src="${product.image}" alt="${product.title}" loading="lazy" decoding="async"/>  
      <h3>${product.title}</h3>
      <p class="rating">⭐${product.rating.rate}</p>
      <p class="review">(${product.rating.count})</p>
      <p class="price">$${product.price}</p>
      <button class="add-cart" data-id="${product.id}"><i class="fa-solid fa-cart-shopping"></i>
         Add to Cart
      </button>
    </div>
  `;      
  });
})} ;

const button = document.querySelector(".features");

if (button) {
    document.querySelector(".left-btn").onclick = () => {
        button.scrollBy({
            left: -300,
            behavior: "smooth"
        });
    };

    document.querySelector(".right-btn").onclick = () => {
        button.scrollBy({
            left: 300,
            behavior: "smooth"
        });
    };
}
const categories = document.querySelectorAll("[data-category]");
categories.forEach(category => {
    category.addEventListener("click", (event) => {
        event.preventDefault()
    });
});

const productcontainer= document.querySelector(".products");
const title = document.querySelector("#category-title");   

const products = [
    
    
    {
        id:1,
        title: "Men's Fashion Shirt",
        price:50.40,
        rating:3.9,
        image:"images/alex-haigh-fEt6Wd4t4j0-unsplash.jpg", 
        description:"A High Quality Cream Fashion Shirt For Men With A Blue Style At The Front The Shirt",
        category:"Fashion"
        },
    {
        id:2,
        title: "Men's Fashion Trouser",
        price:45,
        rating:3.5,
        image:"images/tuananh-blue-h6PKsr0wDH4-unsplash.jpg",
        hoverImage:"images/tuananh-blue-muo8Zdkz_4w-unsplash.jpg",
        description:"Durable and trendy jeans with a comfortable fit.",
        category:"Fashion"
        },
    {
        id:3,
        title: " Elegant Pendant Necklace",
        price:30,
        rating:4.2,
        image:"images/andrey-ilkevich-OLMF4bJr6S4-unsplash.jpg",
        hoverImage:"images/andrey-ilkevich-VGAbNGbse7I-unsplash.jpg",
        description:"A beautiful necklace designed to complement your outfit.",
        category:"Accessories"
    },
    {
        id:4,
        title: "Women's Fashion Handbag",
        price:150,
        rating:3.8,
        image:"images/arno-senoner-oCXVxwTFwqE-unsplash.jpg",
        hoverImage:"images/arno-senoner-l0BhJJhkvXg-unsplash.jpg",
        description:"A fashionable handbag with a spacious interior for everyday essentials.",
        category:"Bags"
    },
    {
        id:5,
        title: "Men's White Plain Shirt",
        price:10,
        rating:2.2,
        image:"images/avtar-singh-8ACmRoleM24-unsplash.jpg",
        description:"Comfortable and trendy clothing for everyday occasions.",
        category:"Fashion"
    },
    {
        id:6,
        title: "Wireless Bluetooth Headphones",
        price:40,
        rating:4.2,
        image:"images/c-d-x-dBwadhWa-lI-unsplash.jpg",
        hoverImage:"images/c-d-x-PDX_a_82obo-unsplash.jpg",
        description:"A portable speaker delivering convenient wireless audio.",
        category:"Electronics"
    },
    {
        id:7,
        title: "Women's Leather Handbag",
        price:150,
        rating:4.4,
        image:"images/creative-headline-APNnyM36puU-unsplash.jpg",
        hoverImage:"images/creative-headline-vD_qELkZaAs-unsplash.jpg",
        description:"A fashionable handbag with a spacious interior for everyday essentials",
        category:"Bags"
    },
    {
        id:8,
        title: "Apple AirPods Pro(3nd Generation)",
        price:80,
        rating:3.2,
        image:"images/daniel-romero-AgLMrojqjAM-unsplash.jpg",
        hoverImage:"images/omid-armin-gSZCLsE7ysc-unsplash.jpg",
        description:"Compact wireless earbuds designed for convenient listening.",
        category:"Electronics"
    },
    {
        id:9,
        title: "Cross-Pendant Necklace",
        price:35,
        rating:4.8,
        image:"images/diego-castaneda-5YjP3zUb2OA-unsplash.jpg",
        hoverImage:"images/diego-castaneda-Cvs9fF-xXno-unsplash.jpg",
        description:"A beautiful necklace designed to complement your outfit.",
        category:"Accessories"
    },
    {
        id:10,
        title: "Women's Fashion Bag",
        price:250,
        rating:3.3,
        image:"images/genesis-warner-0gUziFbiCOE-unsplash.jpg",
        hoverImage:"images/genesis-warner-CjPQRw3DZSs-unsplash.jpg",
        description:"A fashionable handbag with a spacious interior for everyday essentials.",
        category:"Bags"
    },
    {
        id:11,
        title: "Iphone 17 ProMax",
        price:3000,
        rating:4,
        image:"images/igor-omilaev-3EYu6B86yWk-unsplash.jpg",
        hoverImage:"images/igor-omilaev-9lxCn2_ymq0-unsplash.jpg",
        description:"Iphone 17 ProMax with Orange Background Color and modern smartphone designed for communication and everyday tasks.",
        category:"Electronics"
    },
    {
        id:12,
        title: "Men's Casual Trouser",
        price:90,
        rating:3.7,
        image:"images/matthew-moloney-5NPId7L1_p4-unsplash.jpg",
        hoverImage:"images/matthew-moloney-YeGao3uk8kI-unsplash.jpg",
        description:"Durable and trendy jeans with a comfortable fit.",
        category:"Fashion"
    },
    {
        id:13,
        title: "Women's Leather Handbag",
        price:95,
        rating:2.2,
        image:"images/muneeb-malhotra-cZ1d6k7vJvE-unsplash.jpg",
        hoverImage:"images/muneeb-malhotra-hpMdmTrdlVI-unsplash.jpg",
        description:"A fashionable handbag with a spacious interior for everyday essentials.",
        category:"Bags"
    },
    {
        id:14,
        title: "Apple AirPod Pro(2nd Generation)",
        price:100,
        rating:4.9,
        image:"images/nidheesh-kavalan-wscuT4NtHXE-unsplash.jpg",
        hoverImage:"images/john-m-smit-Mc5EwlPC3zA-unsplash.jpg",
        description:"Compact wireless earbuds designed for convenient listening.",
        category:"Electronics"
    },
    {
        id:15,
        title: "Dell Latitude Business Laptop",
        price:300,
        rating:3.5,
        image:"images/pakata-goh-RDolnHtjVCY-unsplash.jpg",
        hoverImage:"images/pakata-goh-EJMTKCZ00I0-unsplash.jpg",
        description:"",
        category:"Electronics"
    },
    {
        id:16,
        title: "Women's Fashion Heels",
        price:150,
        rating:4,
        image:"images/pexels-jose-martin-segura-benites-1422456152-27204296.jpg",
        hoverImage:"images/pexels-rankzl-192436742-17739666.jpg",
        description:"A reliable device suitable for productivity, learning and entertainment.",
        category:"Shoes"
    },
    {
        id:17,
        title: "Rolex Classic Wristwatch",
        price:200,
        rating:4.1,
        image:"images/laurenz-heymann-al6s6JpnZis-unsplash.jpg",
        hoverImage:"images/ph-c-sang-8PzBx71aecg-unsplash.jpg",
        description:"A stylish timepiece combining functionality and elegance.",
        category:"Accessories"
    },
    {
        id:18,
        title: "Gold-Plated Necklace",
        price:60,
        rating:3.8,
        image:"images/product-edit-q-GnNK3yzKc-unsplash.jpg",
        hoverImage:"images/snowscat-_lQJUdNpOr0-unsplash.jpg",
        description:"A beautiful necklace designed to complement your outfit.",
        category:"Accessories"
    },
    {
        id:19,
        title: "Apple MacBook Air",
        price:1000,
        rating:4.2,
        image:"images/giorgio-trovato-8krX0HkXw8c-unsplash.jpg",
        hoverImage:"images/maxim-hopman-Hin-rzhOdWs-unsplash.jpg",
        description:"A reliable device suitable for productivity, learning and entertainment.",
        category:"Electronics"
    },
    {
        id:20,
        title:"Rolex Silver Wristwatch",
        price:300,
        rating:4.5,
        image:"images/patrick-langwallner-GaHmbqNh5q8-unsplash.jpg",
        hoverImage:"images/adam-bignell-Zkf5HBAbQWc-unsplash.jpg",
        description:"A stylish timepiece combining functionality and elegance.",
        category:"Accessories"
    },
    {
        id:21,
        title: "Men's Luxury Leather Watch",
        price:150,
        rating:3.5,
        image:"images/paul-cuoco-CO2vOhPqlrM-unsplash.jpg",
        hoverImage:"images/tadeusz-lakota-Tb38UzCvKCY-unsplash.jpg",
        description:"A stylish timepiece combining functionality and elegance.",
        category:"Accessories"
    },
    {
        id:22,
        title: "Unisex Nike Sneakers",
        price:100,
        rating:3.7,
        image:"images/andres-jasso-PqbL_mxmaUE-unsplash (1).jpg",
        description:"Comfortable sneakers suitable for everyday activities.",
        category:"Shoes"
    },
    {
        id:23,
        title: "Women's Fashion Bag",
        price:45.50,
        rating:3.9,
        image:"images/arno-senoner-ZT16YkAYueo-unsplash.jpg",
        description:"A stylish and compact bag perfect for everyday outings.",
        category:"Bags"
    },
    {
        id:24,
        title: "Women's Fashion Handbag",
        price:25,
        rating:2.5,
        image:"images/aurelia-dubois-xzrJCS4grC4-unsplash.jpg",
        description:"A fashionable handbag with a spacious interior for everyday essentials",
        category:"Bags"
    },
    {
        id:25,
        title: "Women's Elegant Necklace",
        price:15,
        rating:3.0,
        image:"images/cesar-o-neill-dvqdAgt1HwU-unsplash.jpg",
        description:"Women's Elegant Necklace suitable for any dress",
        category:"Accessories"
    },
    {
        id:26,
        title: "Elegant Necklace",
        price:40,
        rating:4.3,
        image:"images/coppertist-wu-aevligkWHQw-unsplash.jpg",
        description:"A beautiful necklace designed to complement your outfit",
        category:"Accessories"
    },
        {
        id:27,
        title: "Electric Blending Machine",
        price:100,
        rating:4.5,
        image:"images/daniel-norris-ZN_86cZrSN0-unsplash.jpg",
        description:"A practical kitchen appliance for blending fruits and preparing smoothies.",
        category:"Home-Appliances"
    },
    {
        id:28,
        title: "Women's Bum-Short",
        price:35,
        rating:4.7,
        image:"images/engin-akyurt-Hd4nlxLgIbA-unsplash.jpg",
        description:"Durable and trendy jeans with a comfortable fit.",
        category:"Fashion"
    },
    {
        id:29,
        title: "Mini Handbag",
        price:25,
        rating:3.9,
        image:"images/engin-akyurt-Zg2pTZ5PGY4-unsplash.jpg",
        description:"A modern bag designed for convenience and easy carrying.",
        category:"Bags"
    },
    {
        id:30,
        title: "Men's Fashion Shirt",
        price:15,
        rating:3.8,
        image:"images/faith-yarn-Wr0TpKqf26s-unsplash.jpg",
        description:"A stylish, lightweight shirt designed for everyday comfort.",
        category:"Fashion"
    },
    {
        id:31,
        title:"Women's Fashion Bag",
        price:30,
        rating:4.3,
        image:"images/farah-samy-2bPimrz-Lgo-unsplash.jpg",
        description:"A fashionable handbag with a spacious interior for everyday essentials.",
        category:"Bags"
    },
    {
        id:32,
        title: "Wireless Bluetooth Headphone",
        price:50,
        rating:4.1,
        image:"images/frank-septillion-xTFuumSktVo-unsplash.jpg",
        description:"A portable speaker delivering convenient wireless audio.",
        category:"Electronics"
    },
    {
        id:33,
        title: "Elengant Necklace",
        price:10,
        rating:4.9,
        image:"images/hosniye-sadeghi-rvF5EglUXWg-unsplash.jpg",
        description:"Elegant jewellery suitable for casual and formal occasions.",
        category:"Accessories"
    },
    {
        id:34,
        title: "Gucci Sneakers",
        price:70,
        rating:3.9,
        image:"images/husien-bisky-q5fAPvaDkdU-unsplash.jpg",
        description:"Gucci Sneakers is a comfortable sneakers suitable for everyday activities.",
        category:"Shoes"
    },
    {
        id:35,
        title: "Men's Fashion Shirt",
        price:30,
        rating:3.6,
        image:"images/insung-yoon-heiY3B5Ib6k-unsplash.jpg",
        description:"- Modern fashion pieces designed for a stylish appearance.",
        category:"Fashion"
    },
    {
        id:36,
        title: "Men's  Coporate Shirt",
        price:100,
        rating:4.9,
        image:"images/first.jpg",
        description:"Bangant Men's Coporate Quality Formal Office Plain Long Sleeve Shirt - Blue",
        category:"Fashion"
    },
    {
        id:37,
        title: "Women's Leather Bag",
        price:30,
        rating:3.2,
        image:"images/irene-kredenets-tcVH_BwHtrc-unsplash.jpg",
        description:"A fashionable handbag with a spacious interior for everyday essentials.",
        category:"Bags"
    },
    {
        id:38,
        title: "Women's Gucci Cross-Bag",
        price:22,
        rating:3.9,
        image:"images/james-ree-ZmeFtu11Hpc-unsplash.jpg",
        description:"A modern bag designed for convenience and easy carrying.",
        category:"Bags"
    },
    {
        id:39,
        title: "Nike-Air Sneakers",
        price:67.45,
        rating:3.9,
        image:"images/jeff-tumale-SD9Jyl1xNQ4-unsplash.jpg",
        description:"Nike-Air Sneakers is a comfortable sneakers suitable for everyday activities.",
        category:"Shoe"
    },
    {
        id:40,
        title: "Women's Leather Handbag",
        price:29.99,
        rating:4.0,
        image:"images/laura-chouette-CtOA9wbFAdQ-unsplash.jpg",
        description:"A fashionable handbag with a spacious interior for everyday essentials.",
        category:"Bags"
    },
    {
        id:41,
        title: "Unisex Pink-Hat",
        price:20,
        rating:4.1,
        image:"images/laura-chouette-ryD0Ryl14Z0-unsplash.jpg",
        description:"Elegant and fashionable hat suitable for casual and special occasions.",
        category:"Fashion"
    },
    {
        id:42,
        title: "Men's Classic Wristwatch",
        price:32,
        rating:4.2,
        image:"images/marmi-sica-FF2ZLo_rojE-unsplash.jpg",
        description:"A trendy accessory that adds a finishing touch to your look.",
        category:"Accessories"
    },
    {
        id:43,
        title: "Double Pendant Necklace",
        price:40,
        rating:4.3,
        image:"images/maxim-mox-9sFPJv4GO24-unsplash.jpg",
        description:"Double Pendant Necklace designed to complement your outfit.",
        category:"Accessories"
    },
    {
        id:44,
        title: "Women's Shorts",
        price:19,
        rating:4.4,
        image:"images/milada-vigerova-p8Drpg_duLw-unsplash.jpg",
        description:"Durable and trendy cotton with a comfortable fit.",
        category:"Fashion"
    },
    {
        id:45,
        title: "Women's Fashion Heels",
        price:25,
        rating:3.8,
        image:"images/mohammad-metri-E-0ON3VGrBc-unsplash.jpg",
        description:"Elegant footwear perfect for parties and special occasions.",
        category:"Shoes"
    },
    {
        id:46,
        title: "Unisex Canvas Sneakers",
        price:90,
        rating:3.5,
        image:"images/mojtaba-fahiminia-t4g1gctAaKk-unsplash.jpg",
        description:"Unisex Canvas Sneakers is a lightweight shoes designed for comfort and active lifestyles.",
        category:"Shoes"
    },
    {
        id:47,
        title: "Women's Leather Handbag",
        price:14,
        rating:3.6,
        image:"images/mostafa-mahmoudi-J4DnKxz_3sA-unsplash.jpg",
        description:"A stylish and compact bag perfect for everyday outings.",
        category:"Bags"
    },
    {
        id:48,
        title: "Gold-Plated Earrings",
        price:9.99,
        rating:3.9,
        image:"images/nataliya-melnychuk-5ngCICAXiH0-unsplash.jpg",
        description:"Elegant jewellery suitable for casual and formal occasions.",
        category:"Accessories"
    },
    {
        id:49,
        title: "Multicolor Nike-Air Sneakers",
        price:35,
        rating:4,
        image:"images/one91creative-dPu--mMBUbM-unsplash.jpg",
        description:"Lightweight sneakers designed for comfort and active lifestyles.",
        category:"Shoes"
    },
    {
        id:50,
        title: "Heart Pendant Necklace",
        price:13.50,
        rating:3.5,
        image:"images/oscar-ramirez-b2-BC0fOtr8-unsplash.jpg",
        description:"A beautiful necklace designed to complement your outfit.",
        category:"Accessories"
    },
    {
        id:51,
        title: "Women's Scandals",
        price:21,
        rating:3.2, 
        image:"images/pexels-a-darmel-8989556.jpg",
        description:"Simple and comfortable scandal for everyday use.",
        category:"Shoes"
    },
    {
        id:52,
        title: "Women's Blue-Heels",
        price:90,
        rating:3.9,
        image:"images/pexels-bellazhong-4376757.jpg",
        description:"Elegant footwear perfect for parties and special occasions.",
        category:"Shoes"
    },
    {
        id:53,
        title: "Men's Wine Canvas",
        price:19,
        rating:2.5,
        image:"images/pexels-efrem-efre-2786187-6961151.jpg",
        description:"Lightweight shoes designed for comfort and active lifestyles.",
        category:"Shoes"
    },
    {
        id:54,
        title: "Women's Fashion Heels",
        price:22,
        rating:3.5,
        image:"images/pexels-dacostashotit-34736062.jpg",
        description:"Classic footwear combining elegance and durability.",
        category:"Shoes"
    },
    {
        id:55,
        title: "Unisex Black Scandals",
        price:130,
        rating:3.4,
        image:"images/pexels-eugenia-remark-5767088-31129829.jpg",
        description:"Lightweight scandals designed for comfort and active lifestyles.",
        category:"Shoes"
    },
    {
        id:56,
        title: "Unisex Scandals",
        price:110,
        rating:4.3,
        image:"images/pexels-eugenia-remark-5767088-31129841.jpg",
        description:"Lightweight scandals designed for comfort and active lifestyles.",
        category:"Shoes"
    },
    {
        id:57,
        title: "Women's Brown heel",
        price:28,
        rating:3.7,
        image:"images/virginia-marinova-RtEsvjHyYqY-unsplash.jpg",
        description:"Elegant footwear perfect for parties and special occasions.",
        category:"Shoes"
    },
    {
        id:58,
        title: "Men's Fashion Shoe",
        price:25.30,
        rating:4.3,
        image:"images/tylermike525-brogue-shoes-5983822_1920.jpg",
        description:"Lightweight fashion shoes designed for comfort and active lifestyles.",
        category:"Shoes"
    },
    {
        id:59,
        title: "Mini Handbag",
        price:15,
        rating:4.5,
        image:"images/towfiqu-barbhuiya-E5YT-If0Rmk-unsplash.jpg",
        description:"A stylish and compact mini handbag perfect for everyday outings.",
        category:"Bag"
    },
    {
        id:60,
        title: "Unisex Brown Coat",
        price:26,
        rating:4.7,
        image:"images/tobias-tullius-Fg15LdqpWrs-unsplash.jpg",
        description:"Comfortable and trendy clothing for everyday occasions.",
        category:"Fashion"
    },
    {
        id:61,
        title: "Casual School Backpack",
        price:30,
        rating:4.8,
        image:"images/sun-lingyan-_H0fjILH5Vw-unsplash.jpg",
        description:"A lightweight and practical bag for books and personal items.",
        category:"Bag"
    },
    {
        id:62,
        title: "Heart Pendant Necklace",
        price:10,
        rating:3,
        image:"images/sabrianna-UE9D_QtOyRs-unsplash.jpg",
        description:"A beautiful necklace designed to complement your outfit.",
        category:"Accessories"
    },
    {
        id:63,
        title:"Casual School Backpack",
        price:30,
        rating:4.5,
        image:"images/wiser-by-the-mile-SwWCo1k92M4-unsplash.jpg",
        description:"A lightweight and practical bag for books and personal items.",
        category:"Bag"
    },
    {
        id:64,
        title: "Unisex Puma Canvas",
        price:32,
        rating:4.7,
        image:"images/the-dk-photography-NUoPWImmjCU-unsplash.jpg",
        description:"Comfortable unisex canvas suitable for everyday activities.",
        category:"Shoes"
    },
    {
        id:65,
        title: "Unisex Loafers Shoes",
        price:75,
        rating:4.5,
        image:"images/pexels-jose-martin-segura-benites-1422456152-27426618.jpg",
        description:"Unisex Loafers Shoes is a classic footwear combining elegance and durability.",
        category:"Shoes"
    },
    {
        id:66,
        title: "Women's Cream-Color Slippers",
        price:25,
        rating:3.2,
        image:"images/pexels-nikitaxnikitin-9074406.jpg",
        description:"- Simple and comfortable footwear for everyday use.",
        category:"Shoes"
    },
    {
        id:67,
        title: "Classic Silver WristWatch",
        price:40,
        rating:4.3,
        image:"images/ryan-chan-3XbFQkhWKIA-unsplash.jpg",
        description:"A stylish timepiece combining functionality and elegance.",
        category:"Accessories"
    },
    {
        id:68,
        title: "Red Wireless Bluetooth Headphone",
        price:25,
        rating:3.7,
        image:"images/qasim-malick-gRHi-XlBSq4-unsplash.jpg",
        description:"A portable speaker delivering convenient wireless audio.",
        category:"Electronics"
    },
    {
        id:69,
        title: "Women's Black Heels",
        price:21,
        rating:3.6,
        image:"images/pexels-vika-glitter-392079-13229857.jpg",
        description:"Elegant footwear perfect for parties and special occasions.",
        category:"Shoes"
    },
    {
        id:70,
        title: "Unisex Fashion Sneakers",
        price:27,
        rating:4.1,
        image:"images/ryan-plomp-jvoZ-Aux9aw-unsplash.jpg",
        description:" Unisex classic sneakers combining elegance and durability.",
        category:"Shoes"
    },
    {
        id:71,
        title: "Unisex Sport Sneakers",
        price:23,
        rating:4.6,
        image:"images/pexels-introspectivedsgn-7710997.jpg",
        description:"Lightweight shoes designed for comfort and active lifestyles.",
        category:"Shoes"
    },
    {
        id:72,
        title: "Cooking Pot",
        price:35,
        rating:3.5,
        image:"images/becca-tapert-hneG0Illco4-unsplash.jpg",
        hoverImage:"images/becca-tapert-jNRoaz5xY_c-unsplash.jpg",
        description:"A convenient appliance for cooking in our daliy lifes",
        category:"Home-Appliances"
    },
    {
        id:73,
        title: "Gold-Coated Cutleries",
        price:20,
        rating:4.9,
        image:"images/andrey-ilkevich-k_cTXzdQuqA-unsplash.jpg",
        hoverImage:"images/beyza-kaplan-z6oUGO9W92Q-unsplash.jpg",
        description:"A Gold-Coated Cutlery use for eating foods",
        category:"Home-Appliances" 
    },
    {
        id:74,
        title: "Refridgerator",
        price:400.50,
        rating:4.3,
        image:"images/alex-tyson-IjfDxaiM6bE-unsplash.jpg",
        description:"A reliable appliance designed to keep food and drinks fresh.",
        category:"Home-Appliances"
    },
    {
        id:75,
        title: "Silver-Coated Cutleries",
        price:20,
        rating:4.2,
        image:"images/andrey-ilkevich-YXe0d6T4ToA-unsplash.jpg",
        description:"A Silver-Coated Cutlery use for eating foods",
        category:"Home-Appliances"
    },
    {
        id:76,
        title: "Pink-Refridgerator",
        price:370,
        rating:3.9,
        image:"images/ivan-rudoy-ZI_7BGJHrFs-unsplash.jpg",
        description:"A pink reliable appliance designed to keep food and drinks fresh.",
        category:"Home-Appliances"
    },
    {
        id:77,
        title: "Cream Cooking Pot",
        price:40,
        rating:4.2,
        image:"images/cooker-king-QAQ6pJLcQSA-unsplash.jpg",
        hoverImage:"images/cooker-king-EUjewiqtnkw-unsplash.jpg",
        description:"A cream cooking pot is a convenient appliance for cooking in our daliy lifes",
        category:"Home-Appliances"
    },
    {
        id:78,
        title: "Gas Cooker",
        price:170,
        rating:3.8,
        image:"images/eduardo-pastor-1bQSP0_iLMc-unsplash.jpg",
        description:"A useful Kitchen appliance for heating and preparing meals.",
        category:"Home-Appliances"
    },
    {
        id:79,
        title: "Double Microwave",
        price:300,
        rating:4.3,
        image:"images/lisa-anna-OZPVdo-YQjE-unsplash.jpg",
        description:"A useful kitchen appliance for heating meals.",
        category:"Home-Appliances"
    },
    {
        id:80,
        title: "Microwave",
        price:150,
        rating:3.9, 
        image:"images/lisa-anna-rss0ikBeekU-unsplash.jpg",
        description:"A useful kitchen appliance for heating and preparing meals.",
        category:"Home-Appliances"
    },
    {
        id:81,
        title: "Silver-Refridgerator",
        price:450.70,
        rating:4.6,
        image:"images/lisa-anna-ZkWMfHPNWpw-unsplash.jpg",
        description:"A reliable appliance designed to keep food and drinks fresh.",
        category:"Home-Appliances"
    },
    {
        id:82,
        title: "Washing Machine",
        price:500,
        rating:4.9,
        image:"images/planetcare-5cpBWEl6y6c-unsplash.jpg",
        hoverImage:"images/planetcare-23coWmkTNSg-unsplash.jpg",
        description:"A reliable appliance designed to wash cloths",
        category:"Home-Appliances"
    },
    {
        id:83,
        title: "Cotton Chambray Shirt",
        price:95,
        rating:4.4,
        image:"images/fashion-img.jpg",
        description:"Cotton Chambray Shirt-Navy Blue ",
        category:"Fashion"
    },
    {
        id:84,
        title: "Classic Wrist Watch For Men",
        price:200,
        rating:4.1,
        image:"images/watch (7).jpg",
        description:"A classic watch for men is more than just a timepiece. It’s a statement of identity. Timeless watches feature clean designs, bold dials, and durable craftsmanship. Whether automatic or quartz, their appeal remains unmatched across generations.",
        category:"Accessories"
    }
]

categories.forEach(category => {
    category.addEventListener("click", (event) => {
    event.preventDefault();

    const selectedCategory = category.dataset.category;

    const filteredProducts = products.filter(product => {
        return product.category === selectedCategory;
    });
    title.textContent = selectedCategory + " Products"
    productcontainer.innerHTML="";

    filteredProducts.forEach(product => {
    productcontainer.innerHTML += `
    <div class="product-card" data-id="${product.id}">
        <img
            class="product-image"
            src="${product.image}"
            loading="lazy"
            decoding="async"
            data-original="${product.image}"
            data-hover="${product.hoverImage || ""}"
            alt="${product.title}"
        />  
        <h3>${product.title}</h3>
        <p class="rating-r">⭐${product.rating}</p>        
        <p class="price-p">$${product.price}</p>
        <button class="add-cart" data-id="${product.id}"><i class="fa-solid fa-cart-shopping"></i>
        Add to Cart
        </button> 
    </div>`
  })    
    const images = document.querySelectorAll(".product-image")

    images.forEach(img => {

    if (!img.dataset.hover) return;

    img.addEventListener("mouseenter", () => {
        img.src = img.dataset.hover;
    });

    img.addEventListener("mouseleave",() => {
        img.src = img.dataset.original  
   })
  })

})
  
})

const overlay = document.querySelector(".product-overlay");
let detailQuantity = 1;
document.addEventListener("click", (event) => {
  if (event.target.closest(".add-cart")) return;

  const card = event.target.closest(".product-card");
  if (!card) return;

  const container = card.closest(".features, .products");
  if (!container) return;

  const productId = Number(card.dataset.id);

  const selectedProduct = container.classList.contains("features")
    ? apiProducts.find(product => product.id === productId)
    : products.find(product => product.id === productId);

  if (!selectedProduct) return;
  const sizeContainer = document.querySelector(".details-size");

  const category = selectedProduct.category.toLowerCase();

  if (category === "fashion" || category.includes("clothing")) {
  sizeContainer.style.display = "block";
 } else {
  sizeContainer.style.display = "none";
 }
  currentDetailProduct = selectedProduct;

  currentDetailSource = container.classList.contains("features")
  ? "api"
  : "manual";

  overlay.querySelector(".details-image").src = selectedProduct.image;

  overlay.querySelector(".details-image").alt = selectedProduct.title;

  overlay.querySelector(".details-title").textContent = selectedProduct.title;

  overlay.querySelector(".details-price").textContent =
  `$${Number(selectedProduct.price).toLocaleString()}`;
  
  const closeButton = document.querySelector(".close-details");

  closeButton.addEventListener("click", () => {
  overlay.style.display = "none";
  });
  
  overlay.querySelector(".details-description").textContent =
  selectedProduct.description || "No description available.";

  overlay.style.display = "flex";
  detailQuantity = 1;
  overlay.querySelector(".details-quantity span").textContent = 1;  
});


overlay.addEventListener("click", (event) => {
  if (event.target.closest("increase")) {
    detailQuantity++;
  }

  if (event.target.closest("decrease")) {
    if (detailQuantity > 1) {
      detailQuantity--;
    }
  }

  overlay.querySelector(".details-quantity span").textContent = detailQuantity;
 });
 const detailAddCart = document.querySelector(".details-add-cart");

  detailAddCart.addEventListener("click", () => {
  if (!currentDetailProduct) return;
  const selectedSize = document.querySelector("#product-size").value;

  if (
  document.querySelector(".details-size").style.display === "block" &&
  !selectedSize
  ) {
  alert("Please select a size.");
  return;
  }

   const existingProduct = cart.find(item =>
   item.id === currentDetailProduct.id &&
   item.source === currentDetailSource &&
   (item.size || "") === (selectedSize || "")
   );

  if (existingProduct) {
    existingProduct.quantity += detailQuantity;
  } else {
    cart.push({
      ...currentDetailProduct,
      source: currentDetailSource,
      quantity: detailQuantity,
        size: selectedSize || ""
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  overlay.style.display = "none";
  detailQuantity = 1;
 });

document.addEventListener("click", (event) => {
  if (event.target.closest(".increase")) {
    detailQuantity++;
  } 
  else if (event.target.closest(".decrease")) {
    detailQuantity = Math.max(1, detailQuantity - 1);
  } 
  else {
    return;
  }

  document.querySelector(".details-quantity span").textContent = detailQuantity;
});

const shopAllContainer = document.querySelector("#shop-all-products");

if (shopAllContainer) {
    products.forEach(product => {
        shopAllContainer.innerHTML += `
            <div class="product-card" data-id="${product.id}">
                <img
                 src="${product.image}"
                 alt="${product.title}"
                 class="product-image"
                 loading="lazy"
                 data-original="${product.image}"
                 data-hover="${product.hoverImage || ""}"
                />
                <h3>${product.title}</h3>
                <p class="rating-r">⭐${product.rating}</p>
                <p class="price-p">$${product.price}</p>
                <button class="add-cart" data-id="${product.id}">
                    <i class="fa-solid fa-cart-shopping"></i>
                    Add to Cart
                </button>
            </div>
        `;
    });
}

const searchInput = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");

if (searchInput && searchBtn) {
    searchBtn.addEventListener("click", () => {
        const searchValue = searchInput.value.toLowerCase().trim();
        searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        searchBtn.click();
      }
     });

        const filteredProducts = products.filter(product =>
            product.title.toLowerCase().includes(searchValue)
        );

        shopAllContainer.innerHTML = "";

        filteredProducts.forEach(product => {
            shopAllContainer.innerHTML += `
                <div class="product-card" data-id="${product.id}">
                    <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
                    <h3>${product.title}</h3>
                    <p class="rating-r">⭐${product.rating}</p>
                    <p class="price-p">$${product.price}</p>
                    <button class="add-cart" data-id="${product.id}">
                        <i class="fa-solid fa-cart-shopping"></i>
                        Add to Cart
                    </button>
                </div>
            `;
        });
    });
}