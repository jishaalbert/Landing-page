import engineering from "./assets/engineering.jpg";
function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>

      
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 50px",
          background: "#0f172a",
          color: "white",
          flexWrap: "wrap"
        }}
      >
        <h2>Creatus Technologies</h2>

        <button
          style={{
            background: "orange",
            border: "none",
            padding: "12px 20px",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Request a Quote
        </button>
      </header>

      {/* Hero Section */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            window.innerWidth < 768 ? "1fr" : "1fr 1fr",
          gap: "40px",
          padding: "60px 50px",
          alignItems: "center",
        }}
      >

        {/* Left */}
        <div>
          <h1
            style={{
              fontSize: window.innerWidth < 768 ? "32px" : "48px",
              lineHeight: "1.2",
              marginBottom: "20px",
              color: "#0f172a",
            }}
          >
            Convert Physical Parts to Production-Ready CAD Models
          </h1>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.6",
              color: "#444",
            }}
          >
            High-accuracy reverse engineering for manufacturing,
            mining, and automotive industries. Get STL to STEP/IGES
            conversion with guaranteed accuracy.
          </p>

          <button
            style={{
              background: "orange",
              border: "none",
              padding: "14px 28px",
              borderRadius: "5px",
              marginTop: "25px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Request a Quote
          </button>
        </div>

        {/* Right */}
        <div>
          <img
            src="https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="engineering"
            style={{
              width: "100%",
              borderRadius: "10px",
            }}
          />
        </div>
      </section>

      {/* Features */}
      <section
        style={{
          padding: "50px",
          background: "#f3f4f6",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
            color: "#0f172a",
          }}
        >
          Tailored 3D Solutions
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              window.innerWidth < 768 ? "1fr" : "1fr 1fr 1fr",
            gap: "20px",
          }}
        >

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "10px",
            }}
          >
            <h3>Stop Struggling with Dumb Files</h3>
            <p>Convert scanned files into editable CAD models.</p>
          </div>

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "10px",
            }}
          >
            <h3>Eliminate Downtime</h3>
            <p>Recover lost drawings and damaged components quickly.</p>
          </div>

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "10px",
            }}
          >
            <h3>Zero-Fitment Risk</h3>
            <p>Ensure high precision and manufacturing accuracy.</p>
          </div>

        </div>
      </section>

      {/* Industries */}
      <section
        style={{
          padding: "50px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
            color: "#0f172a",
          }}
        >
          Industries We Serve
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              window.innerWidth < 768 ? "1fr" : "1fr 1fr",
            gap: "20px",
          }}
        >

          <div style={{
            background:"#f3f4f6",
            padding:"25px",
            borderRadius:"10px"
          }}>
            <h3>Mining & Heavy Industry</h3>
            <p>Precision reverse engineering for industrial equipment.</p>
          </div>

          <div style={{
            background:"#f3f4f6",
            padding:"25px",
            borderRadius:"10px"
          }}>
            <h3>Automotive & Aerospace</h3>
            <p>High-accuracy CAD conversion for critical parts.</p>
          </div>

          <div style={{
            background:"#f3f4f6",
            padding:"25px",
            borderRadius:"10px"
          }}>
            <h3>Manufacturing</h3>
            <p>Production-ready parametric models and workflows.</p>
          </div>

          <div style={{
            background:"#f3f4f6",
            padding:"25px",
            borderRadius:"10px"
          }}>
            <h3>Architecture & Heritage</h3>
            <p>3D documentation and restoration support services.</p>
          </div>

        </div>
      </section>

      {/* Process */}
      <section
        style={{
          padding: "50px",
          background:"#f3f4f6"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
            color: "#0f172a",
          }}
        >
          Our 3-Step Reverse Engineering Process
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              window.innerWidth < 768 ? "1fr" : "1fr 1fr 1fr",
            gap: "20px",
          }}
        >

          <div style={{
            background:"white",
            padding:"25px",
            borderRadius:"10px"
          }}>
            <h3>1. Precision 3D Scanning</h3>
            <p>Capture accurate physical dimensions.</p>
          </div>

          <div style={{
            background:"white",
            padding:"25px",
            borderRadius:"10px"
          }}>
            <h3>2. Point Cloud Processing</h3>
            <p>Transform scan data into usable geometry.</p>
          </div>

          <div style={{
            background:"white",
            padding:"25px",
            borderRadius:"10px"
          }}>
            <h3>3. Parametric Modeling</h3>
            <p>Create editable CAD files ready for manufacturing.</p>
          </div>

        </div>
      </section>

      {/* Contact Form */}
      <section
        style={{
          padding:"50px"
        }}
      >
        <h2
          style={{
            textAlign:"center",
            marginBottom:"30px",
            color:"#0f172a"
          }}
        >
          Request a Quote
        </h2>

        <form
          style={{
            maxWidth:"600px",
            margin:"auto",
            display:"flex",
            flexDirection:"column",
            gap:"15px"
          }}
        >

          <input
            type="text"
            placeholder="Your Name"
            required
            style={{
              padding:"15px"
            }}
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            style={{
              padding:"15px"
            }}
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
            style={{
              padding:"15px"
            }}
          />

          <textarea
            placeholder="Comments"
            rows="5"
            style={{
              padding:"15px"
            }}
          ></textarea>

          <button
            style={{
              background:"orange",
              border:"none",
              padding:"15px",
              fontWeight:"bold",
              cursor:"pointer"
            }}
          >
            Submit
          </button>

        </form>
      </section>

    </div>
  );
}

export default App;