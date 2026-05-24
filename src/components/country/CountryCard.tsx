import styles from "./country.module.css";
import { type Country } from "../../type/country.type";
import { useState } from "react";
import CartModal from "../../modal/CartModal";

type CountryCardProps = {
  items: Country[];
};

const CountryCard = ({ items }: CountryCardProps) => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCartItem = async (name: string) => {
    const cartItem = items.find((item) => item.name.common == name);
    setSelectedCountry(cartItem);
    setIsModalOpen(true);
  };

  return (
    <div>
      {selectedCountry && isModalOpen && (
        <CartModal details={selectedCountry} setIsModalOpen={setIsModalOpen} />
      )}
      <div className={styles.container}>
        {items?.map((country, index) => (
          <div
            key={index}
            className={styles.cart}
            onClick={() => handleCartItem(country.name.common)}
            style={{ cursor: "pointer" }}
          >
            <img src={country.flags.png} alt={country.name.common} />
            <span>{country?.name?.common}</span>
            <span>{country?.capital[0]}</span>
            <span>{country?.region}</span>
            <span>{country?.population}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryCard;
