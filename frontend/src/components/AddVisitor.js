import { useState } from "react";
import axios from "axios";
import { Form, Button, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import "./AddVisitor.css";  

function AddVisitor() {
  const [formData, setFormData] = useState({
    name: "",
    card_number: "",
    department: "",
    purpose: "",
    employee: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://10.11.1.104:5000/api/visitors/add",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.success("✔ تم إضافة الزائر بنجاح", {
      position: "top-center",
      autoClose: 2000,
    });

    setFormData({
      name: "",
      card_number: "",
      department: "",
      purpose: "",
      employee: "",
    });

  } catch (err) {
    console.error(err.response?.data || err);
    toast.error("❌ ليس لديك صلاحية أو حدث خطأ");
  }

  setLoading(false);
};

  return (
    <div className="visitor-page">
      <Card className="visitor-card">
        <h3>إضافة زائر جديد</h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>اسم الزائر</Form.Label>
            <Form.Control
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>رقم البطاقة</Form.Label>
            <Form.Control
              name="card_number"
              value={formData.card_number}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>الإدارة / القسم</Form.Label>
            <Form.Control
              name="department"
              value={formData.department}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>الغرض من الزيارة</Form.Label>
            <Form.Control
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>الموظف المستقبل</Form.Label>
            <Form.Control
              name="employee"
              value={formData.employee}
              onChange={handleChange}
            />
          </Form.Group>

          <Button type="submit" disabled={loading}>
            {loading ? "جاري الإضافة..." : "إضافة الزائر"}
          </Button>
        </Form>
      </Card>
    </div>
  );
}

export default AddVisitor;