const products = [
  {
    id: 1,
    name: "Adidas Prophere",
    alias: "adidas-prophere",
    price: 350,
    description:
      "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.",
    shortDescription:
      "The midsole contains 20% more Boost for an amplified Boost feeling.",
    quantity: 995,
    image: "http://svcy3.myclass.vn/images/adidas-prophere.png",
  },
  {
    id: 2,
    name: "Adidas Prophere Black White",
    alias: "adidas-prophere-black-white",
    price: 450,
    description:
      "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.",
    shortDescription:
      "The midsole contains 20% more Boost for an amplified Boost feeling.",
    quantity: 990,
    image: "http://svcy3.myclass.vn/images/adidas-prophere-black-white.png",
  },
  {
    id: 3,
    name: "Adidas Prophere Customize",
    alias: "adidas-prophere-customize",
    price: 375,
    description:
      "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.",
    shortDescription:
      "The midsole contains 20% more Boost for an amplified Boost feeling.",
    quantity: 415,
    image: "http://svcy3.myclass.vn/images/adidas-prophere-customize.png",
  },
  {
    id: 4,
    name: "Adidas Super Star Red",
    alias: "adidas-super-star-red",
    price: 465,
    description:
      "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.",
    shortDescription:
      "The midsole contains 20% more Boost for an amplified Boost feeling.",
    quantity: 542,
    image: "http://svcy3.myclass.vn/images/adidas-super-star-red.png",
  },
  {
    id: 5,
    name: "Adidas Swift Run",
    alias: "adidas-swift-run",
    price: 550,
    description:
      "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.",
    shortDescription:
      "The midsole contains 20% more Boost for an amplified Boost feeling.",
    quantity: 674,
    image: "http://svcy3.myclass.vn/images/adidas-swift-run.png",
  },
  {
    id: 6,
    name: "Adidas Tenisky Super Star",
    alias: "adidas-tenisky-super-star",
    price: 250,
    description:
      "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.",
    shortDescription:
      "The midsole contains 20% more Boost for an amplified Boost feeling.",
    quantity: 456,
    image: "http://svcy3.myclass.vn/images/adidas-tenisky-super-star.png",
  },
  {
    id: 7,
    name: "Adidas Ultraboost 4",
    alias: "adidas-ultraboost-4",
    price: 450,
    description:
      "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.",
    shortDescription:
      "The midsole contains 20% more Boost for an amplified Boost feeling.",
    quantity: 854,
    image: "http://svcy3.myclass.vn/images/adidas-ultraboost-4.png",
  },
  {
    id: 8,
    name: "Adidas Yeezy 350",
    alias: "adidas-yeezy-350",
    price: 750,
    description:
      "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.",
    shortDescription:
      "The midsole contains 20% more Boost for an amplified Boost feeling.",
    quantity: 524,
    image: "http://svcy3.myclass.vn/images/adidas-yeezy-350.png",
  },
  {
    id: 9,
    name: "Nike Adapt BB",
    alias: "nike-adapt-bb",
    price: 630,
    description:
      "Nike shoe is the rare high-percentage shooter who's also a coach's dream on D.",
    shortDescription: "Paul George is the rare high-percentage shooter",
    quantity: 599,
    image: "http://svcy3.myclass.vn/images/nike-adapt-bb.png",
  },
  {
    id: 10,
    name: "Nike Air Max 97",
    alias: "nike-air-max-97",
    price: 650,
    description:
      "Nike shoe is the rare high-percentage shooter who's also a coach's dream on D.",
    shortDescription: "Paul George is the rare high-percentage shooter",
    quantity: 984,
    image: "http://svcy3.myclass.vn/images/nike-air-max-97.png",
  },
  {
    id: 11,
    name: "Nike Air Max 97 Blue",
    alias: "nike-air-max-97-blue",
    price: 450,
    description:
      "Nike shoe is the rare high-percentage shooter who's also a coach's dream on D.",
    shortDescription: "Paul George is the rare high-percentage shooter",
    quantity: 875,
    image: "http://svcy3.myclass.vn/images/nike-air-max-97-blue.png",
  },
  {
    id: 12,
    name: "Nike Air Max 270 React",
    alias: "nike-air-max-270-react",
    price: 750,
    description:
      "Nike shoe is the rare high-percentage shooter who's also a coach's dream on D.",
    shortDescription: "Paul George is the rare high-percentage shooter",
    quantity: 445,
    image: "http://svcy3.myclass.vn/images/nike-air-max-270-react.png",
  },
];

function Modal(props) {
  var product = props.product;
  if (!product) return null;
  return React.createElement(
    "div",
    {
      className: "modal-bg",
      onClick: function (e) {
        if (
          e.target.className &&
          e.target.className.indexOf("modal-bg") !== -1
        ) {
          props.onClose();
        }
      },
    },
    React.createElement(
      "div",
      { className: "modal", role: "dialog", "aria-modal": "true" },
      React.createElement(
        "div",
        { className: "modal-left" },
        React.createElement("img", { src: product.image, alt: product.name })
      ),
      React.createElement(
        "div",
        { className: "modal-right" },
        React.createElement("h2", null, product.name),
        React.createElement(
          "div",
          { style: { display: "flex", gap: 10, alignItems: "center" } },
          React.createElement("div", { className: "tag" }, "$" + product.price),
          React.createElement(
            "div",
            { className: "tag" },
            "Qty: " + product.quantity
          )
        ),
        React.createElement(
          "p",
          { style: { marginTop: 10 } },
          product.description
        ),
        React.createElement(
          "div",
          { className: "modal-meta" },
          React.createElement(
            "button",
            {
              className: "btn btn-primary",
              onClick: function () {
                alert("Đã thêm vào giỏ (demo)");
              },
            },
            "Add to cart"
          ),
          React.createElement(
            "button",
            { className: "btn btn-outline", onClick: props.onClose },
            "Close"
          )
        )
      )
    )
  );
}

function ProductItem(props) {
  var item = props.item;
  return React.createElement(
    "div",
    { className: "card" },
    React.createElement(
      "div",
      { className: "thumb" },
      React.createElement("img", { src: item.image, alt: item.name })
    ),
    React.createElement(
      "div",
      { className: "meta" },
      React.createElement("div", { className: "title" }, item.name),
      React.createElement("div", { className: "price" }, "$" + item.price)
    ),
    React.createElement(
      "div",
      { style: { color: "#9fb1c7", fontSize: 13 } },
      item.shortDescription
    ),
    React.createElement(
      "div",
      { className: "actions", style: { marginTop: "auto" } },
      React.createElement(
        "button",
        {
          className: "btn btn-outline",
          onClick: function () {
            props.onShow(item);
          },
        },
        "Details"
      ),
      React.createElement(
        "button",
        {
          className: "btn btn-primary",
          onClick: function () {
            alert("Add to cart (demo)");
          },
        },
        "Buy"
      )
    )
  );
}

function ProductList(props) {
  return React.createElement(
    "div",
    { className: "grid" },
    props.products.map(function (p) {
      return React.createElement(ProductItem, {
        key: p.id,
        item: p,
        onShow: props.onShow,
      });
    })
  );
}

function ShoesStore() {
  var _a = React.useState(""),
    query = _a[0],
    setQuery = _a[1];
  var _b = React.useState(null),
    selected = _b[0],
    setSelected = _b[1];

  var filtered = React.useMemo(
    function () {
      var q = (query || "").trim().toLowerCase();
      if (!q) return products;
      return products.filter(function (p) {
        return (
          (p.name && p.name.toLowerCase().indexOf(q) !== -1) ||
          (p.shortDescription &&
            p.shortDescription.toLowerCase().indexOf(q) !== -1)
        );
      });
    },
    [query]
  );

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement(
      "div",
      { className: "header" },
      React.createElement(
        "div",
        { className: "brand" },
        React.createElement(
          "div",
          { className: "logo" },
          React.createElement("img", { src: "logo.png", alt: "logo" })
        ),
        React.createElement(
          "div",
          null,
          React.createElement("h1", null, "Shoes Shop"),
          React.createElement(
            "div",
            { style: { color: "var(--muted)", fontSize: 13 } },
            "React props exercise - demo"
          )
        )
      ),
      React.createElement(
        "div",
        { className: "search" },
        React.createElement(
          "svg",
          {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            style: { opacity: 0.7 },
          },
          React.createElement("path", {
            d: "M21 21l-4.35-4.35",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          React.createElement("circle", {
            cx: "11",
            cy: "11",
            r: "6",
            stroke: "currentColor",
            strokeWidth: "1.6",
          })
        ),
        React.createElement("input", {
          placeholder: "Search shoes...",
          value: query,
          onChange: function (e) {
            setQuery(e.target.value);
          },
        })
      )
    ),
    React.createElement(ProductList, {
      products: filtered,
      onShow: function (p) {
        setSelected(p);
      },
    }),
    selected &&
      React.createElement(Modal, {
        product: selected,
        onClose: function () {
          setSelected(null);
        },
      })
  );
}

var root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(ShoesStore));
