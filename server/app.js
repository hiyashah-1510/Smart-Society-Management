const express = require("express");
const cors = require("cors");

const connectDB =
  require("./config/db");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/residents",
  require("./routes/residentRoutes")
);

app.use(
  "/api/family",
  require("./routes/familyMemberRoutes")
);

app.use(
  "/api/vehicles",
  require("./routes/vehicleRoutes")
);

app.use(
  "/api/flats",
  require("./routes/flatRoutes")
);

app.use(
  "/api/visitors",
  require("./routes/visitorRoutes")
);

app.use(
  "/api/complaints",
  require(
    "./routes/complaintRoutes"
  )
);

app.use(
  "/api/facilities",
  require(
    "./routes/facilityRoutes"
  )
);

app.use(
  "/api/notices",
  require(
    "./routes/noticeRoutes"
  )
);

app.use(
  "/api/polls",
  require(
    "./routes/pollRoutes"
  )
);

app.use(
  "/api/notifications",
  require(
    "./routes/notificationRoutes"
  )
);

app.use(
  "/api/analytics",
  require(
    "./routes/analyticsRoutes"
  )
);

app.get("/login", (req, res) => {
  res.send(
    "Society API Running"
  );
});

app.listen(9013, () => {
  console.log(
    "Server Running On Port 9013"
  );
});