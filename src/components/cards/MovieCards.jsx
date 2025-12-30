import { Component } from "react";

export default class MovieCards extends Component {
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
              height: "180px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "10px"
            }}
          />

          <h3
            style={{
              fontSize: "18px",
              color: "#333",
              marginBottom: "6px"
            }}
          >
            {this.props.title}
          </h3>

          <p
            style={{
              fontSize: "14px",
              color: "#555",
              marginBottom: "8px"
            }}
          >
            {this.props.desc}
          </p>

          <h5
            style={{
              fontSize: "14px",
              marginBottom: "4px",
              color: "#333"
            }}
          >
            Genre
          </h5>

          <ul
            style={{
              paddingLeft: "18px",
              marginBottom: "8px"
            }}
          >
            {this.props.genre.map((value, index) => (
              <li
                key={index}
                style={{
                  fontSize: "13px",
                  color: "#444"
                }}
              >
                {value}
              </li>
            ))}
          </ul>

          <h4
            style={{
              fontSize: "14px",
              color: "#777",
              marginBottom: "4px"
            }}
          >
            Release Year: {this.props.releaseYear}
          </h4>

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
