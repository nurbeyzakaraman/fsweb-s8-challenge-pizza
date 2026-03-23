import { useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./PizzaOrder.css";
import logo from "../../images/iteration-1-images/logo.svg";

const INGREDIENTS = [
  "Pepperoni",
  "Sosis",
  "Kanada Jambonu",
  "Tavuk Izgara",
  "Soğan",
  "Domates",
  "Mısır",
  "Sucuk",
  "Jalapeno",
  "Sarımsak",
  "Biber",
  "Salam",
  "Ananas",
  "Kabak",
];

const BASE_PRICE = 85.5;
const INGREDIENT_PRICE = 5;
const REQRES_API_KEY = import.meta.env.VITE_REQRES_API_KEY || "reqres-free-v1";
const toDataCySlug = (value) =>
  value
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/\s+/g, "-");

function PizzaOrder({ setOrderData }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    size: "",
    dough: "",
    ingredients: [],
    orderNote: "",
  });
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [touchedFields, setTouchedFields] = useState({
    name: false,
    ingredients: false,
  });

  const ingredientTotal = useMemo(
    () => formData.ingredients.length * INGREDIENT_PRICE,
    [formData.ingredients.length]
  );
  const orderTotal = useMemo(
    () => (BASE_PRICE + ingredientTotal) * quantity,
    [ingredientTotal, quantity]
  );

  const isNameValid = formData.name.trim().length >= 3;
  const isSizeValid = formData.size !== "";
  const isDoughValid = formData.dough !== "";
  const isIngredientValid =
    formData.ingredients.length >= 4 && formData.ingredients.length <= 10;
  const isFormValid =
    isNameValid && isSizeValid && isDoughValid && isIngredientValid;

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleIngredientChange = (event) => {
    const { value, checked } = event.target;
    setTouchedFields((prev) => ({ ...prev, ingredients: true }));

    setFormData((prev) => {
      if (checked) {
        if (prev.ingredients.length >= 10) return prev;
        return { ...prev, ingredients: [...prev.ingredients, value] };
      }

      return {
        ...prev,
        ingredients: prev.ingredients.filter((item) => item !== value),
      };
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    const payload = {
      name: formData.name.trim(),
      size: formData.size,
      dough: formData.dough,
      ingredients: formData.ingredients,
      orderNote: formData.orderNote.trim(),
      quantity,
      basePrice: BASE_PRICE,
      ingredientTotal,
      orderTotal: Number(orderTotal.toFixed(2)),
    };

    try {
      const response = await axios.post("https://reqres.in/api/pizza", payload, {
        headers: {
          "x-api-key": REQRES_API_KEY,
          "Content-Type": "application/json",
        },
      });

      const result = { ...payload, ...response.data };
      console.log("Sipariş başarılı:", result);
      setOrderData(result);
      navigate("/success");
    } catch (error) {
      console.error("Sipariş hatası:", error);
      if (error?.response?.status === 401) {
        setSubmitError("API anahtarı geçersiz. Lütfen VITE_REQRES_API_KEY değerini kontrol edin.");
      } else {
        setSubmitError("Sipariş gönderilemedi. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="order-page">
      <header className="order-topbar">
        <img src={logo} alt="Teknolojik Yemekler" className="order-logo" />
        <p>
          Anasayfa - <strong>Sipariş Oluştur</strong>
        </p>
      </header>

      <section className="order-content">
        <article className="product-intro">
          <h1>Position Absolute Acı Pizza</h1>
          <div className="product-meta-row">
            <p className="product-price">85.50TL</p>
            <p className="product-rating">4.9</p>
            <p className="product-rating">(200)</p>
          </div>
          <p className="product-description">
            Frontend Dev olarak hala position:absolute kullanıyorsan bu çok acı pizza tam sana göre.
            Pizza, domates, peynir ve genellikle çeşitli diğer malzemelerle kaplanmış, daha sonra geleneksel
            olarak odun ateşinde bir fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak, düzleştirilmiş
            mayalı buğday bazlı hamurdan oluşan İtalyan kökenli lezzetli bir yemektir.. Küçük bir pizzaya
            bazen pizzetta denir.
          </p>
        </article>

        <form className="order-form" onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <fieldset>
              <legend className="field-title">
                Boyut Seç {!isSizeValid && <span className="required-mark">*</span>}
              </legend>
              {["S", "M", "L"].map((size) => (
                <label key={size} className="choice-pill">
                  <input
                    data-cy={`size-${size.toLowerCase()}`}
                    type="radio"
                    name="size"
                    value={size}
                    checked={formData.size === size}
                    onChange={handleInputChange}
                  />
                  <span>{size}</span>
                </label>
              ))}
            </fieldset>

            <label className="select-field" htmlFor="dough">
              <span className="field-title">
                Hamur Seç {!isDoughValid && <span className="required-mark">*</span>}
              </span>
              <select
                id="dough"
                data-cy="dough-select"
                name="dough"
                value={formData.dough}
                onChange={handleInputChange}
                required
              >
                <option value="">Hamur Kalınlığı</option>
                <option value="Ince">İnce</option>
                <option value="Normal">Normal</option>
                <option value="Kalin">Kalın</option>
              </select>
            </label>
          </div>

          <fieldset>
            <legend>Ek Malzemeler</legend>
            <p className="hint">En fazla 10 malzeme seçebilirsiniz. 5TL</p>
            <div className="ingredient-grid">
              {INGREDIENTS.map((ingredient) => {
                const isChecked = formData.ingredients.includes(ingredient);
                const isDisabled = formData.ingredients.length >= 10 && !isChecked;

                return (
                  <label key={ingredient} className="ingredient-item">
                    <input
                      data-cy={`ingredient-${toDataCySlug(ingredient)}`}
                      type="checkbox"
                      value={ingredient}
                      checked={isChecked}
                      disabled={isDisabled}
                      onChange={handleIngredientChange}
                    />
                    <span>{ingredient}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <label htmlFor="name" className="text-field">
            <span className="field-title">
              İsim {!formData.name.trim() && <span className="required-mark">*</span>}
            </span>
            <input
              id="name"
              data-cy="name-input"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              minLength={3}
              placeholder="Lütfen adınızı girin"
              required
              onBlur={() => setTouchedFields((prev) => ({ ...prev, name: true }))}
            />
          </label>

          <label htmlFor="orderNote" className="text-field">
            Sipariş Notu
            <textarea
              id="orderNote"
              name="orderNote"
              value={formData.orderNote}
              onChange={handleInputChange}
              placeholder="Siparişine eklemek istediğin bir not var mı?"
            />
          </label>

          <section className="order-summary">
            <div className="order-actions">
              <div className="quantity-box">
                <button
                  type="button"
                  aria-label="Azalt"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  -
                </button>
                <span data-cy="quantity">{quantity}</span>
                <button
                  type="button"
                  aria-label="Arttir"
                  onClick={() => setQuantity((prev) => prev + 1)}
                >
                  +
                </button>
              </div>

              <div className="summary-box">
                <h3>Sipariş Toplamı</h3>
                <p>Seçimler: {ingredientTotal.toFixed(2)}TL</p>
                <p data-cy="total-price"><strong>Toplam: {orderTotal.toFixed(2)}TL</strong></p>
                <button
                  data-cy="submit-order"
                  className="submit-btn"
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                >
                  {isSubmitting ? "Gönderiliyor..." : "SİPARİŞ VER"}
                </button>
              </div>
            </div>
          </section>

          {(hasAttemptedSubmit || touchedFields.name) && !isNameValid && (
            <p className="error-text">İsim alanı en az 3 karakter olmalıdır.</p>
          )}
          {(hasAttemptedSubmit || touchedFields.ingredients) && !isIngredientValid && (
            <p className="error-text">Malzeme seçimi 4 ile 10 arasında olmalıdır.</p>
          )}
          {submitError && <p className="error-text">{submitError}</p>}

        </form>
      </section>
    </main>
  );
}

export default PizzaOrder;

