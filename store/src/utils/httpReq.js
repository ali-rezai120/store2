import toast from "react-hot-toast";

const BASE_URL = "https://fakestoreapi.com";

const postData = async (path, data) => {
  try {
    const res = await fetch(`${BASE_URL}/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    return json;
  } catch (error) {
    toast.error("An error occured!");
  }
};

const getData = async (path) => {
  try {
    const res = await fetch(`${BASE_URL}/${path}`);
    const data = await res.json();
    return data;
  } catch (error) {
    toast.error("An error occured!");
  }
};

export { postData, getData };
