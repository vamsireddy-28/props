import { Component } from "react";

export default class FoodCards extends Component {
  render() {
    return (
      <>
        <div
          style={{
            width: "290px",
            padding: "20px",
            border: "1px solid #ddd",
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

          <h1
            style={{
              fontSize: "20px",
              marginBottom: "6px",
              color: "#333"
            }}
          >
            {this.props.title}
          </h1>

          <p
            style={{
              fontSize: "14px",
              color: "#555",
              marginBottom: "6px"
            }}
          >
            {this.props.desc}
          </p>

          <p
            style={{
              fontSize: "13px",
              color: "#777",
              marginBottom: "6px"
            }}
          >
            Category: {this.props.cate}
          </p>

          <strong
            style={{
              display: "block",
              fontSize: "16px",
              color: "#1a7f37",
              marginBottom: "4px"
            }}
          >
            ₹ {this.props.price}
          </strong>

          <strong
            style={{
              fontSize: "14px",
              color: "#ff9800"
            }}
          >
            ⭐ Rating {this.props.rating}
          </strong>
        </div>
      </>
    );
  }
}
