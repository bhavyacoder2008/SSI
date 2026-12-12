import cbrMachine from "./assets/catalogue/cbr-machine.jpg";
import cbrMould from "./assets/catalogue/cbr-mould.jpg";
import cbrFrame from "./assets/catalogue/cbr-frame.jpg";
import cbrSet from "./assets/ProductImages/6.jpg";
import slumpCone from "./assets/catalogue/slump-cone.jpg";
import hammer from "./assets/ProductImages/8.jpg";
import cylinder from "./assets/catalogue/cylindrical-mould.jpg";
import uBox from "./assets/catalogue/u-box.jpg";
import impact from "./assets/ProductImages/2.jpg";
import weight from "./assets/catalogue/weight.jpg";
import meter from "./assets/ProductImages/12.jpg";

export const categories = [
  {
    id: "soil",
    title: "Soil and CBR",
    cover: cbrMould,
    products: [
      { name: "CBR Testing Machine", image: cbrMachine },
      { name: "CBR Mould", image: cbrMould },
      { name: "CBR Load Frame", image: cbrFrame },
      { name: "CBR Set Accessories", image: cbrSet },
    ],
  },
  {
    id: "concrete",
    title: "Concrete",
    cover: slumpCone,
    products: [
      { name: "Slump Cone Test", image: slumpCone },
      { name: "Concrete Test Hammer", image: hammer },
      { name: "Cylindrical Mould", image: cylinder },
      { name: "Concrete Testing Equipment (U Box)", image: uBox },
    ],
  },
  {
    id: "aggregates",
    title: "Aggregates and accessories",
    cover: impact,
    products: [
      { name: "Aggregate Impact Tester", image: impact },
      { name: "Weights", image: weight },
      { name: "Digital Rapid Moisture Meter", image: meter },
    ],
  },
];
