import { useEffect, useState } from "react";
import PaginatedTable from "../../components/PaginatedTable";
import AddColor from "./AddColor";
import Actions from "./tableAdditions/Action";
import { deleteColorsServices, getColorsServices } from "../../services/color";
import { Alert, Confirm } from "../../utils/alert";

const dataInfo = [
  { field: "id", title: "#" },
  { field: "title", title: "عنوان" },
  { field: "code", title: "کد رنگ" },
];

const searchParams = {
  title: "جستجو",
  placeholder: "قسمتی از عنوان را وارد کنید",
  searchField: "title",
};
const ColorTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [colorToEdit, setColorToEdit] = useState(null);

  const additionField = [
    {
      title: "رنگ",
      elements: (rowData) => (
        <div
          className="w-100 h-100 d-block"
          style={{ background: rowData.code, color: rowData.code }}
        >
          ...
        </div>
      ),
    },
    {
      title: "عملیات",
      elements: (rowData) => (
        <Actions
          rowData={rowData}
          setColorToEdit={setColorToEdit}
          handleDeleteColor={handleDeleteColor}
        />
      ),
    },
  ];

  const handleGetAllColor = async () => {
    setLoading(true);
    const res = await getColorsServices();
    res && setLoading(false);
    if (res.status == 200) {
      setData(res.data.data);
    }
  };

  const handleDeleteColor = async (color) => {
    if (await Confirm("حذف برند", `آیا از حذف ${color.title} اطمینان دارید؟`)) {
      const res = await deleteColorsServices(color.id);
      if (res.status == 200) {
        Alert("انجام شد", res.data.message, "success");
        setData((lastData) => lastData.filter((d) => d.id != color.id));
      }
    }
  };
  useEffect(() => {
    handleGetAllColor();
  }, []);
  return (
    <>
      <PaginatedTable
        data={data}
        loading={loading}
        searchParams={searchParams}
        dataInfo={dataInfo}
        additionField={additionField}
        numOfPage={8}
      >
        <AddColor setColorToEdit={setColorToEdit} colorToEdit={colorToEdit} setData={setData}/>
      </PaginatedTable>
    </>
  );
};

export default ColorTable;
