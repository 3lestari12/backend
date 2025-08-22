const { sql, poolPromise } = require("../config/mssql");

exports.getReport = async (req, res) => {
  try {
    const { selected_date, xOwner, xPC } = req.query;
    console.log("Query Params:", { selected_date, xOwner, xPC });

    const pool = await poolPromise;
    const result = await pool.request()
      .input("pTableIndex", sql.Int, 68)
      .input("pSelectedDate", sql.DateTime, selected_date ? new Date(selected_date) : null)
      .input("pOwner", sql.VarChar, xOwner || "")
      .input("pPC", sql.VarChar, xPC || "")
      .execute("dbo.repor_scan_ekspedisi");

    res.json({
      success: true,
      data: result.recordset
    });
  } catch (err) {
    console.error("❌ Error getReport:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};
