import { useLocation, useParams } from "react-router-dom";
import { getTemplate } from "../api";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import DeleteButton from "./delete-button";
import CloseButton from "./close-button";
import SaveButton from "./save-button";
import { useSelector } from "react-redux";

export default function Template() {
  const { id } = useParams();
  const { state } = useLocation();
  const [data, setData] = useState();
  const [template, setTemplate] = useState();

  const { token } = useSelector((state) => state.token) || {};

  const fetchData = async () => {
    if (id !== "new") setData(await getTemplate({ id, token }));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#FFF",
        padding: "10px",
      }}
    >
      <div
        style={{
          fontWeight: "600",
          fontSize: "large",
          padding: "10px",
          justifyContent: "space-between",
          alignItems: "center",
          display: "flex",
        }}
      >
        <div>Template Message</div>
        <div
          style={{
            justifyContent: "space-around",
            alignItems: "center",
            display: "flex",
          }}
        >
          {state?.mode === "edit" ? (
            <SaveButton id={id} template={template} />
          ) : (
            <>
              <div style={{ paddingRight: "30px" }}>
                <DeleteButton
                  id={id}
                  fetchData={fetchData}
                  status={data?.status}
                />
              </div>

              <CloseButton />
            </>
          )}
        </div>
      </div>
      <div className={styles.rowHeader}></div>

      <div
        style={{
          padding: "10px",
        }}
      >
        {[
          {
            value: id !== "new" ? data?.name : "Name identifier",
            label: "Template Name",
            setValue: (val) => {
              setTemplate((p) => ({ ...p, name: val }));
            },
          },
          {
            value: id !== "new" ? data?.content : "Your Content Here",
            label: "Template Content",
            setValue: (val) => {
              setTemplate((p) => ({ ...p, content: val }));
            },
          },
          {
            value:
              data?.created_at &&
              new Date(data?.created_at).toLocaleDateString(),
            label: "Created On",
            isEditable: false,
          },
          {
            value:
              data?.updated_at &&
              new Date(data?.updated_at).toLocaleDateString(),
            label: "Last Updated On",
            isEditable: false,
          },
        ].map(({ value, label, isEditable, setValue }) => (
          <RowComp
            value={value}
            mode={state?.mode}
            label={label}
            isEditable={isEditable}
            setValue={setValue}
          />
        ))}
        {id !== "new" && (
          <div style={{ padding: "20px" }}>
            <div
              style={{
                backgroundColor: data?.status ? "#00ff045a" : "#ff1100b0",
                width: "fit-content",
                padding: "10px",
                paddingLeft: "20px",
                paddingRight: "20px",
                borderRadius: 200,
                fontWeight: "700",
              }}
            >
              {data?.status ? "active" : "inactive"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const RowComp = ({ value, mode, label, isEditable = true, setValue }) => {
  return value ? (
    <div style={{ padding: "20px" }}>
      <div style={{ fontWeight: "600", fontSize: "large" }}>{label}</div>
      <div style={{ color: "#667085", fontWeight: "600", padding: "8px" }}>
        {mode === "edit" && isEditable ? (
          <InputComp placeholder={value} setValue={setValue} />
        ) : (
          value
        )}
      </div>
    </div>
  ) : (
    <></>
  );
};

const InputComp = ({ placeholder, setValue }) => {
  return (
    <textarea
      placeholder={placeholder}
      style={{ fontWeight: "600", padding: "8px" }}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};
