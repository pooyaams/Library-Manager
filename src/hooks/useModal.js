import {useState} from "react";

const useModal = () => {
    const [data, setData] = useState(null);

    const openModal = (payLoad) => {
        setData(payLoad);
    }

    const closeModal = () => {
        setData(null);
    }

    return {data, openModal, closeModal};
}

export default useModal