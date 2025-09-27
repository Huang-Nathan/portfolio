// Project Section Logo's
// import center from './src/assets/pics//projects/Nigeria_Church/hps30_center.jpeg';
// import total from './src/assets/pics/projects/Nigeria_Church/total.jpeg';
// import left from './src/assets/pics/projects/Nigeria_Church/hps30left.jpeg';
// import detail from './src/assets/pics/projects/Nigeria_Church/detail.jpeg';
// import screen from './src/assets/pics/projects/Nigeria_Church/screen.jpeg';



//  export const projects = [
//     {
//       id: 0,
//       title: "Nigeria Church",
//       description:
//         "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
//       image: center,
//       images:[center, total, left, detail, screen],
//       tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
//       github: "https://github.com/codingmastr/GitHub-Profile-Search-App-Using-React-JS",
//       webapp: "https://githubprofiledetective.netlify.app/",
//     },
//     {
//       id: 1,
//       title: "Tanzania Island",
//       description:
//         "the power output of the PV system is 45KWp.  2b. battery does not belong to Atess, manufacturer is RJ tech. the battery capacity is 122.8kwh.",
//       image: left,
//       images:[center, total, left, detail, screen],
//       tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
//       github: "https://github.com/codingmastr/CSPrep",
//       webapp: "https://csprep.netlify.app/",
//     },
//     {
//       id: 2,
//       title: "Movie Recommendation App",
//       description:
//         "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
//       image: detail,
//       images:[center, total, left, detail, screen],
//       tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
//       github: "https://github.com/codingmastr/Movie-Recommendation-App",
//       webapp: "https://movie-recommendation-app-jet.vercel.app/",
//     },
//     {
//       id: 3,
//       title: "Email Validator NPM Package",
//       description:
//         "An efficient and customizable NPM package for validating email addresses. Built using React.js and Node.js, it provides robust validation features to help developers ensure that email inputs meet required formats and standards.",
//       image: screen,
//       images:[center, total, left, detail, screen],
//       tags: ["React JS", "Node.js", "NPM", "Validation"],
//       github: "https://github.com/codingmastr/cmtk-email-validator",
//       webapp: "https://www.npmjs.com/package/cmtk-email-validator",
//     },
//     {
//       id: 4,
//       title: "Task Reminder Chrome Extension Tool",
//       description:
//         "A productivity-boosting Chrome extension designed to help users manage and remember their daily tasks. Built using JavaScript, it offers a simple interface with reminders and task notifications to keep users on track.",
//       image: total,
//       images:[center, total, left, detail, screen],
//       tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
//       github: "https://github.com/codingmastr/Task-Reminder-Tool",
//       webapp: "chrome://extensions/?id=kngheeibjnnidhfoomkpnbeghackheci",
//     },
//     {
//       id: 5,
//       title: "Webverse Digital",
//       description:
//         "The official website for Webverse Digital, a creative digital marketing agency. Built using HTML, CSS, and JavaScript, it features visually appealing animations and a clean design to showcase the agency's services.",
//       image: total,
//       images:[center, total, left, detail, screen],
//       tags: ["HTML", "CSS", "JavaScript", "Framer Motion"],
//       github: "https://github.com/codingmastr/Webverse-Digital",
//       webapp: "https://webversedigital.com/",
//     },
//     {
//       id: 6,
//       title: "Coding Master",
//       description:
//         "An ed-tech platform where users can access tech and coding-related blogs, notes, interview questions, e-books, and premium content with payment integration. Built with full-stack technologies for a seamless learning experience.",
//       image: total,
//       images:[center, total, left, detail, screen],
//       tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
//       github: "https://codingmasterweb.in/",
//       webapp: "https://codingmasterweb.in/",
//     },
//     {
//       id: 7,
//       title: "Image Search App",
//       description:
//         "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
//       image: screen,
//       images:[center, total, left, detail, screen],
//       tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
//       github: "https://github.com/codingmastr/Image-Search-App",
//       webapp: "https://imagsearch.netlify.app/",
//     },
//     {
//       id: 8,
//       title: "Image Background Remover",
//       description:
//         "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
//       image: screen,
//       images:[center, total, left, detail, screen],
//       tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
//       github: "https://github.com/codingmastr/Image-Background-Remover",
//       webapp: "https://removeyourbg.netlify.app/",
//     },
//   ];  


// End







// New Way

// 1 Sea Turtle

// import pics
const seaImages = import.meta.glob('/src/assets/pics/projects/SeaTurtle/*.{jpg,jpeg,png}', { eager: true });
// group
const seaImageArray = Object.entries(seaImages).map(([path, mod]) => ({
  path,
  src: mod.default,
}));
const seaCover = seaImageArray.find(img => img.path.includes('FM'))?.src;
const seaImagesOnlySrc = seaImageArray.map(img => img.src);


// 2 Italy Factory
const italyFactoryImages = import.meta.glob('/src/assets/pics/projects/Italy_factory/*.{jpg,jpeg,png}', { eager: true });
const italyFactoryImageArray = Object.entries(italyFactoryImages).map(([path, mod]) => ({
  path,
  src: mod.default,
}));
const italyFactoryCover = italyFactoryImageArray.find(img => img.path.includes('FM'))?.src;
const italyFactoryImagesOnlySrc = italyFactoryImageArray.map(img => img.src);


// 3 Nigeria Farm
const nFarmImages = import.meta.glob('/src/assets/pics/projects/Nigeria_farm/*.{jpg,jpeg,png}', { eager: true });
const nFarmImageArray = Object.entries(nFarmImages).map(([path, mod]) => ({
  path,
  src: mod.default,
}));
const nFarmCover = nFarmImageArray.find(img => img.path.includes('1FM'))?.src;
const nFarmImagesOnlySrc = nFarmImageArray.map(img => img.src);


// 4 Greek Food Factory
const foodImages = import.meta.glob('/src/assets/pics/projects/Food_Factory/*.{jpg,jpeg,png}', { eager: true });
// group
const foodImageArray = Object.entries(foodImages).map(([path, mod]) => ({
  path,
  src: mod.default,
}));
const foodCover = foodImageArray.find(img => img.path.includes('FM'))?.src;
const foodImagesOnlySrc = foodImageArray.map(img => img.src);

// 5 Zimbabwe Farm
const farmImages = import.meta.glob('/src/assets/pics/projects/Zimbabwe_farm/*.{jpg,jpeg,png}', { eager: true });
// group
const farmImageArray = Object.entries(farmImages).map(([path, mod]) => ({
  path,
  src: mod.default,
}));
const farmCover = farmImageArray.find(img => img.path.includes('FM'))?.src;
const farmImagesOnlySrc = farmImageArray.map(img => img.src);




export const projects = [
  {
    // Sea Turtle
    id: 0,
    title: "Sea Turtle Island Project",
    description: "The PV system is 300KWp. The inverter size is 390kW. The battery capacity is 1250kwh. Anti-corrosion design.",
    image: seaCover,  // 取第一张作为封面
    images: seaImagesOnlySrc,    // 整个数组作为轮播图
    video_link:'https://www.youtube.com/watch?v=Dn8Ye-HernQ&list=PLd01Kdj22rFo5hiT97_fJfnEYx3hPPxgh&index=18',
    tags: ["Thailand","Hybrid System", "HPS", "390kW/1250kWh","Indoor Installation","Video"],
  },
  {
    // Italy Factory
    id: 1,
    title: "Italy Factory",
    description: "Containerized BESS solution with 250kW and 400kWh, the PV system is 650kWp. ~90% reduction in energy consumption. Zero production interruptions due to our seamless function that covers any grid failure",
    image: italyFactoryCover,
    images: italyFactoryImagesOnlySrc,
    video_link:'https://www.youtube.com/watch?v=dWDe-qd3YFs&list=PLd01Kdj22rFo5hiT97_fJfnEYx3hPPxgh&index=2',
    tags: ["Italy", "Hybrid System", "PCS", "250kW/400kWh", "Container","Video"],
  },
  {
    // Large Farm
    id: 2,
    title: "Large Farm Project",
    description: "The System is 3000kwp with 3000kW inverter and 4300kWh battery. Just shipped from China, will update soon",
    image: nFarmCover,
    images: nFarmImagesOnlySrc,
    video_link:'https://www.youtube.com/watch?v=vFfKJ_9TI1w&',
    tags: ["Nigeria", "Hybrid System", "PCS", "3000kW/4300kWh", "RTF", "Container", "Video"],
  },

  {
    // Greek Food Factory
    id: 3,
    title: "Food Factory",
    description: "The PV system is 2000kWp with PCS500 and 3000kWh. Remote control the system to operate and sell the electricity to grid",
    image: foodCover,
    images: foodImagesOnlySrc,
    video_link:'https://www.youtube.com/watch?v=Gu2FtScJDd0&list=PLd01Kdj22rFo5hiT97_fJfnEYx3hPPxgh&index=3',
    tags: ["Greece", "Hybrid System", "PCS", "500kW/3000kWh", "Indoor Installation","Video"],
  },

    {
      // Zimbabwe Farm
    id: 4,
    title: "Farm Project",
    description: "The PV system is 120kWp with HPS100. Now the farmer can pump water and power his farm simultaneously on sunny days, while the battery ensures 4 hours of backup at night.",
    image: farmCover,
    images: farmImagesOnlySrc,
    video_link:'https://www.youtube.com/watch?v=uAWuVnBVgP8&list=PLd01Kdj22rFo5hiT97_fJfnEYx3hPPxgh&index=9',
    tags: ["Zimbabwe", "Hybrid System", "HPS", "100KW", "Indoor Installation","Video"],
  },
];


