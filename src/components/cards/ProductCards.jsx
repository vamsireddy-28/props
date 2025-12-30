import { Component } from "react";

export default class ProductCards extends Component {
  render() {
    return (
      <>
        <div
          style={{
            width: "290px",
            padding: "20px",
            border: "2px solid #ddd",
            borderRadius: "10px",
            margin: "20px",
            fontFamily: "Arial, sans-serif",
            backgroundColor: "#fff",
            boxShadow: "0 4px 8px rgba(0,0,0,0.08)"
          }}
        >
          <img
            src={this.props.img}
            alt={this.props.title}
            style={{
              width: "100%",
              height: "160px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "10px"
            }}
          />

          <h4
            style={{
              fontSize: "16px",
              color: "#333",
              marginBottom: "6px"
            }}
          >
            {this.props.title}
          </h4>

          <p
            style={{
              fontSize: "14px",
              color: "#555",
              marginBottom: "6px"
            }}
          >
            {this.props.desc}
          </p>

          <strong
            style={{
              display: "block",
              fontSize: "14px",
              color: "#444",
              marginBottom: "4px"
            }}
          >
            Brand: {this.props.brand}
          </strong>

          <h4
            style={{
              fontSize: "14px",
              color: "#ff9800",
              marginBottom: "4px"
            }}
          >
            ⭐ Rating {this.props.rating}
          </h4>

          <strong
            style={{
              fontSize: "14px",
              color: this.props.instock ? "#1a7f37" : "#d32f2f"
            }}
          >
            {this.props.instock ? "✔ Available" : "✖ Out of Stock"}
          </strong>
        </div>
      </>
    );
  }
}
