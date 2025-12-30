import { Component } from "react";

export default class CourseCard extends Component {
  render() {
    return (
      <div
        style={{
          width: "290px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "18px",
          margin: "15px",
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
        }}
      >
        <img
          src={this.props.thumbnail}
          alt={this.props.title}
          style={{
            width: "100%",
            height: "150px",
            objectFit: "cover",
            borderRadius: "6px"
          }}
        />

        <h3
          style={{
            fontSize: "16px",
            margin: "10px 0 6px",
            color: "#222"
          }}
        >
          {this.props.title}
        </h3>

        <p
          style={{
            fontSize: "13px",
            color: "#555",
            margin: "4px 0"
          }}
        >
          Instructor: {this.props.instructor}
        </p>

        <p
          style={{
            fontSize: "13px",
            color: "#555",
            margin: "4px 0"
          }}
        >
          Duration: {this.props.duration}
        </p>

        <strong
          style={{
            fontSize: "13px",
            color: "#333"
          }}
        >
          Level: {this.props.level}
        </strong>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px",
            alignItems: "center"
          }}
        >
          <span style={{ fontWeight: "600", color: "#000" }}>
            ₹{this.props.price}
          </span>

          <span style={{ fontSize: "13px", color: "#f39c12" }}>
            ⭐ {this.props.rating}
          </span>
        </div>
      </div>
    );
  }
}
