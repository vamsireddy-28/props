import { Component } from "react";

export default class HotelCards extends Component {
  render() {
    return (
      <>
        <div
          style={{
            width: "290px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            margin: "20px",
            fontFamily: "Arial, sans-serif",
            backgroundColor: "#fff",
            boxShadow: "0 4px 8px rgba(0,0,0,0.08)"
          }}
        >
          <h1
            style={{
              fontSize: "20px",
              marginBottom: "8px",
              color: "#333"
            }}
          >
            {this.props.title}
          </h1>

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

          <p
            style={{
              fontSize: "14px",
              color: "#555",
              marginBottom: "6px"
            }}
          >
            {this.props.desc}
          </p>

          <span
            style={{
              display: "block",
              fontSize: "13px",
              color: "#777",
              marginBottom: "6px"
            }}
          >
            📍 {this.props.loc}
          </span>

          <strong
            style={{
              display: "block",
              fontSize: "18px",
              color: "#1a7f37",
              marginBottom: "6px"
            }}
          >
            ₹ {this.props.price}
          </strong>

          <p
            style={{
              fontSize: "14px",
              fontWeight: "bold",
              color: "#ff9800",
              marginBottom: "8px"
            }}
          >
            ⭐ Rating {this.props.rate}
          </p>

          <strong
            style={{
              fontSize: "14px",
              color: "#333"
            }}
          >
            Amenities
          </strong>

          <ol
            style={{
              paddingLeft: "18px",
              marginTop: "6px"
            }}
          >
            {this.props.amenities.map((amen, index) => (
              <li
                key={index}
                style={{
                  fontSize: "13px",
                  color: "#444",
                  marginBottom: "3px"
                }}
              >
                {amen}
              </li>
            ))}
          </ol>
        </div>
      </>
    );
  }
}
