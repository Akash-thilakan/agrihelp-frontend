import React, { useEffect, useState } from "react";
import FarmerHeader from "../components/FarmerHeader";
import Footer from "../../common/Components/Footer";
import SearchIcon from "@mui/icons-material/Search";
import { getAllCropsAPI } from "../../services/allAPI";
import SERVERURL from "../../services/serverURL";
import { Link } from "react-router-dom";

function FarmerHome() {
  const [allCrops, setAllCrops] = useState([]);
  const [tools, setTools] = useState([]);

  const [filteredCrops, setFilteredCrops] = useState([]);
  const [filteredTools, setFilteredTools] = useState([]);

  const [searchKey, setSearchKey] = useState("");

  // Fetch data
  const getAllCrops = async () => {
    try {
      const result = await getAllCropsAPI();

      setAllCrops(result.data.crops);
      setTools(result.data.tools);

      // Initially show all
      setFilteredCrops(result.data.crops);
      setFilteredTools(result.data.tools);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllCrops();
  }, []);

  // Search logic (frontend-only)
  useEffect(() => {
    if (searchKey.trim() === "") {
      setFilteredCrops(allCrops);
      setFilteredTools(tools);
    } else {
      const key = searchKey.toLowerCase();

      setFilteredCrops(
        allCrops.filter(
          (item) =>
            item.productName.toLowerCase().includes(key) ||
            item.category.toLowerCase().includes(key)
        )
      );

      setFilteredTools(
        tools.filter(
          (item) =>
            item.productName.toLowerCase().includes(key) ||
            item.category.toLowerCase().includes(key)
        )
      );
    }
  }, [searchKey, allCrops, tools]);

  return (
    <>
      <FarmerHeader />

      {/* HERO SECTION */}
      <div className="relative w-full h-[90vh] flex justify-center items-center text-center text-white">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://www.pexels.com/download/video/10041359/"
          autoPlay
          loop
          muted
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]"></div>

        <div className="relative z-10 px-6 max-w-3xl">
          <h1 className="text-5xl font-extrabold drop-shadow-lg">
            Welcome, Farmer
          </h1>

          <p className="text-xl mt-4 text-green-100 font-medium">
            You are the backbone of our country. Your hard work feeds millions.
          </p>

          {/* SEARCH BAR */}
          <div className="hidden md:flex items-center bg-white rounded-full px-4 py-2 my-4 w-full">
            <SearchIcon className="text-green-600" />
            <input
              type="text"
              placeholder="Search crops or tools..."
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
              className="w-full ml-2 outline-none text-black"
            />
          </div>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="px-6 md:px-20 mt-10">
        <h2 className="text-3xl font-semibold text-green-700 mb-6">
          Recommended Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {/* CROPS */}
          {filteredCrops.map((item) => (
            <div
              key={item._id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={`${SERVERURL}/imgUploads/${item.uploadImage}`}
                className="w-full h-40 object-cover"
                alt={item.productName}
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.productName}
                </h3>
                <p className="text-green-600 font-medium mt-2">
                  ₹{item.price} / {item.unit}
                </p>
                <Link to={`/farmerviewproduct/crop/${item._id}`}>
                  <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}

          {/* TOOLS */}
          {filteredTools.map((item) => (
            <div
              key={item._id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={`${SERVERURL}/imgUploads/${item.uploadImage}`}
                className="w-full h-40 object-cover"
                alt={item.productName}
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.productName}
                </h3>
                <p className="text-green-600 font-medium mt-2">
                  ₹{item.price} / {item.unit}
                </p>
                <Link to={`/farmerviewproduct/tool/${item._id}`}>
                  <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}

          {filteredCrops.length === 0 && filteredTools.length === 0 && (
            <p className="text-gray-600 col-span-full text-center">
              No products found.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default FarmerHome;
