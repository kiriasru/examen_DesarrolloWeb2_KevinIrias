import axios from "axios";

const API_URL = 'http://localhost:5000/api';

export const fetchAvgValueByCategory = async () => {
    const response = await axios.get(`${API_URL}/avg-value-by-category`);
    return response.data;

}

export const fetchCountProductByBrand = async () => {
    const response = await axios.get(`${API_URL}/count-product-by-brand`);
    return response.data;

}