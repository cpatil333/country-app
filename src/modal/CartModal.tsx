import { type Country } from "../type/country.type";
import styles from "../modal/cartmodal.module.css";
//https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital
type CardItemDetailsProps = {
  details: Country;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
};
const CartModal = ({ details, setIsModalOpen }: CardItemDetailsProps) => {
  const nativeName = details.name?.nativeName
    ? Object.values(details.name.nativeName)[0]
    : null;

  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modelContent}>
        <button onClick={handleClose}>X</button>
        <span>Country : {details.name.common}</span>
        <span>Native Common : {nativeName?.common}</span>
        <span>Native Official : {nativeName?.official}</span>
        <span>Capital : {details.capital?.[0]}</span>
        <span>Region : {details.region}</span>
        <span>Population : {details.population}</span>
      </div>
    </div>
  );
};

export default CartModal;
