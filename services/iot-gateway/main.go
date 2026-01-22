package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"time"
)

type Device struct {
	ID    string `json:"id"`
	Name  string `json:"name"`
	State string `json:"state"`
}

func main() {
	http.HandleFunc("/api/health", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "Go IoT Gateway is Running! Time: %s", time.Now().Format(time.DateTime))
	})

	http.HandleFunc("/api/devices", func(w http.ResponseWriter, r *http.Request) {
		devices := []Device{
			{ID: "light_1", Name: "客厅灯", State: "on"},
			{ID: "sensor_1", Name: "温度计", State: "26.5℃"},
		}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(devices)
	})

	port := ":8081"
	fmt.Printf("Go running on %s\n", port)
	http.ListenAndServe(port, nil)
}