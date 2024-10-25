import { Link } from "react-router-dom";
import { getTemplates } from "../api";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import DeleteButton from "./delete-button";
import EditButton from "./edit-button";
import { useSelector } from "react-redux";
import SendMessageButton from "./send-message-button";

export default function Templates({ routeToLogin }) {
  const { token } = useSelector((state) => state.token) || {};

  const [data, setData] = useState();
  const [fetching, setFetching] = useState(false);

  const fetchData = async () => {
    setFetching(true);
    let resp = await getTemplates({ token, routeToLogin });
    if (resp?.status === 200) setData(resp?.data);
    setFetching(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className={styles.container}>
        <div className={styles.row}>
          {[
            { label: "Template Name" },
            { label: "Template Content", flex: 2 },
            { label: "Last Updated" },
            { label: "Status" },
            { label: "Actions" },
          ].map(({ label, flex = 1 }) => (
            <div key={label} className={styles.columnHeader} style={{ flex }}>
              {label}
            </div>
          ))}
        </div>
        <div className={styles.rowHeader}></div>
        {data?.map(({ id, name, content, updated_at, status, params }) => (
          <div key={id} className={styles.row}>
            <div className={styles.column}>
              <Link
                to={`/templates/${id}`}
                state={{ mode: "view" }}
                style={{
                  color: "#025ACE",
                  cursor: "pointer",
                  textDecoration: "none",
                }}
              >
                {name}
              </Link>
            </div>
            <div className={styles.column} style={{ flex: 2 }}>
              {content}
            </div>
            <div className={styles.column}>
              {new Date(updated_at).toLocaleDateString()}
            </div>
            <div className={styles.column}>
              <div
                style={{
                  backgroundColor: status ? "#00ff045a" : "#ff1100b0",
                  padding: "10px",
                  paddingLeft: "20px",
                  paddingRight: "20px",
                  borderRadius: 200,
                  fontWeight: "700",
                }}
              >
                {status ? "active" : "inactive"}
              </div>
            </div>
            <div className={styles.column}>
              {status ? (
                <>
                  <EditButton id={id} fetchData={fetchData} status={status} />
                  <SendMessageButton
                    data={params}
                    name={name}
                    fetching={fetching}
                    setFetching={setFetching}
                  />
                </>
              ) : (
                <></>
              )}
              <DeleteButton id={id} fetchData={fetchData} status={status} />
            </div>
          </div>
        ))}
      </div>

      <Link
        style={{
          textDecoration: "none",
          backgroundColor: "#00ff045a",
          height: "36px",
          width: "40px",
          position: "absolute",
          bottom: "80px",
          right: "80px",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          fontSize: "30px",
          fontWeight: "600",
          borderRadius: 100,
          paddingBottom: "4px",
        }}
        to={"/templates/new"}
        state={{ mode: "edit" }}
      >
        +
      </Link>
    </>
  );
}
