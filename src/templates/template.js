import { useLocation, useParams } from "react-router-dom";
import { getFile, getTemplate, uploadFile } from "../api";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import DeleteButton from "./delete-button";
import CloseButton from "./close-button";
import SaveButton from "./save-button";
import { useSelector } from "react-redux";

export default function Template({ routeToLogin }) {
  const { id } = useParams();
  const { state } = useLocation();
  const [template, setTemplate] = useState();
  const [erros, setErrors] = useState();
  const [fileData, setFileData] = useState();
  const [fetching, setFetching] = useState(false);

  const { token } = useSelector((state) => state.token) || {};

  useEffect(() => {
    (async () => {
      if (template?.file && !fileData) {
        setFetching(true);
        let resp = await getFile({ id: template?.file, token });
        if (resp?.status === 200) setFileData(resp?.data);
        setFetching(false);
      }
    })();
    if (template?.content) {
      // let params = template?.content
      //   .split("{{")
      //   .filter((r) => r.includes("}}"))
      //   .map((r) => r.slice(0, r.indexOf("}}")));
      // if (params.length !== 0) {
      //   setTemplate((p) => ({
      //     ...p,
      //     params: {
      //       ...p?.params,
      //       ...params
      //         ?.map((i) => ({ [i]: "" }))
      //         .reduce((a, b) => ({ ...a, ...b }), undefined),
      //     },
      //   }));
      // }
    }
  }, [template]);

  const fetchData = async () => {
    if (id !== "new") {
      setFetching(true);
      let resp = await getTemplate({ id, token, routeToLogin });
      if (resp?.status === 200) setTemplate(resp?.data);
      setFetching(false);
    }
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
            <SaveButton
              id={id}
              template={template}
              setErrors={setErrors}
              fetching={fetching}
              setFetching={setFetching}
            />
          ) : (
            <>
              <div style={{ paddingRight: "30px" }}>
                <DeleteButton
                  id={id}
                  fetchData={fetchData}
                  status={template?.status}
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
            value: id !== "new" ? template?.name : "Name identifier",
            isValue: id !== "new",
            label: "Template Name",
            parameter: "name",
            setValue: (val) => setTemplate((p) => ({ ...p, name: val })),
          },
          {
            value: id !== "new" ? template?.content : "Your Content Here",
            isValue: id !== "new",
            label: "Template Content",
            parameter: "content",
            setValue: (val) => {
              setTemplate((p) => ({ ...p, content: val }));
            },
          },
        ].map(({ value, label, isEditable, setValue, isValue, parameter }) => (
          <RowComp
            isValue={isValue}
            key={label}
            value={value}
            mode={state?.mode}
            label={label}
            isEditable={isEditable}
            setValue={setValue}
            erros={erros}
            parameter={parameter}
          />
        ))}

        {(template?.params || state?.mode !== "view") && (
          <div style={{ padding: "20px" }}>
            <div style={{ fontWeight: "600", fontSize: "large" }}>
              {"Template Params"}
            </div>
            {Object.entries(template?.params || {}).map(([key, value]) => (
              <div
                style={{
                  color: "#667085",
                  fontWeight: "600",
                  padding: "8px",
                  display: "flex",
                  flexDirection: "row",
                }}
              >
                <div
                  style={{
                    paddingRight: "10px",
                  }}
                >
                  {state?.mode === "edit" ? (
                    <InputComp
                      isValue={id !== "new"}
                      placeholder={key}
                      setValue={(val) => {
                        setTemplate((p) =>
                          JSON.parse(
                            JSON.stringify({
                              ...p,
                              params: {
                                ...p?.params,
                                [val]: p?.params?.[key],
                                [key]: undefined,
                              },
                            })
                          )
                        );
                      }}
                    />
                  ) : (
                    `${key} :`
                  )}
                </div>
                <div
                  style={{
                    paddingRight: "10px",
                  }}
                >
                  {state?.mode === "edit" ? (
                    <InputComp
                      isValue={id !== "new"}
                      placeholder={value}
                      setValue={(val) => {
                        setTemplate((p) => ({
                          ...p,
                          params: { ...p?.params, [key]: val },
                        }));
                      }}
                    />
                  ) : (
                    value
                  )}
                </div>
                {(id === "new" || state?.mode === "edit") && (
                  <button
                    onClick={() => {
                      setTemplate((p) => ({
                        ...p,
                        params: JSON.parse(
                          JSON.stringify({ ...p?.params, [key]: undefined })
                        ),
                      }));
                    }}
                  >
                    delete
                  </button>
                )}
              </div>
            ))}
            {(id === "new" || state?.mode === "edit") && (
              <div
                style={{
                  padding: "8px",
                }}
              >
                <button
                  onClick={() => {
                    setTemplate((p) => ({
                      ...p,
                      params: { ...p?.params, "": "" },
                    }));
                  }}
                >
                  add
                </button>
              </div>
            )}
          </div>
        )}
        {(template?.file || state?.mode !== "view") && (
          <div style={{ padding: "20px" }}>
            <div style={{ fontWeight: "600", fontSize: "large" }}>
              {"Template File"}
            </div>
            {fileData && (
              <div
                style={{
                  padding: "8px",
                }}
              >
                {fileData.file_type === "image" && (
                  <img
                    src={fileData.file}
                    style={{ height: "200px", width: "auto" }}
                    alt="Template File"
                  />
                )}
                {fileData.file_type === "video" && (
                  <video
                    style={{ height: "200px", width: "auto" }}
                    alt="Template File"
                    controls
                  >
                    <source src={fileData.file} />
                  </video>
                )}
              </div>
            )}
            {(id === "new" || state?.mode === "edit") && (
              <div
                style={{
                  padding: "8px",
                }}
              >
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={async (e) => {
                    let resp = await uploadFile({
                      file: e.target.files?.[0],
                      token,
                      routeToLogin,
                    });
                    if (resp?.status === 201)
                      setTemplate((p) => ({
                        ...p,
                        file: resp?.data?.file,
                        file_type: resp?.data?.file_type,
                      }));
                  }}
                />
              </div>
            )}
          </div>
        )}
        {[
          {
            value:
              template?.created_at &&
              new Date(template?.created_at).toLocaleDateString(),
            label: "Created On",
            isEditable: false,
          },
          {
            value:
              template?.updated_at &&
              new Date(template?.updated_at).toLocaleDateString(),
            label: "Last Updated On",
            isEditable: false,
          },
        ].map(({ value, label, isEditable, setValue }) => (
          <RowComp
            key={label}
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
                backgroundColor: template?.status ? "#00ff045a" : "#ff1100b0",
                width: "fit-content",
                padding: "10px",
                paddingLeft: "20px",
                paddingRight: "20px",
                borderRadius: 200,
                fontWeight: "700",
              }}
            >
              {template?.status ? "active" : "inactive"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const RowComp = ({
  value,
  mode,
  label,
  isEditable = true,
  setValue,
  isValue,
  erros,
  parameter,
}) => {
  return value !== undefined ? (
    <div style={{ padding: "20px" }}>
      <div style={{ fontWeight: "600", fontSize: "large" }}>{label}</div>
      <div style={{ color: "#667085", fontWeight: "600", padding: "8px" }}>
        {mode === "edit" && isEditable ? (
          <InputComp
            placeholder={value}
            setValue={setValue}
            isValue={isValue}
          />
        ) : (
          value
        )}
      </div>
      <pre style={{ color: "red", paddingLeft: "8px" }}>
        {erros?.[parameter]}
      </pre>
    </div>
  ) : (
    <></>
  );
};

const InputComp = ({ placeholder, setValue, isValue }) => {
  return (
    <textarea
      {...(isValue ? { value: placeholder } : { placeholder: placeholder })}
      style={{ fontWeight: "600", padding: "8px" }}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};
