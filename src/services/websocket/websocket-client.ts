export class WebSocketClient {
  private socket: WebSocket | null = null;

  connect(url: string) {
    this.socket = new WebSocket(url);

    this.socket.onopen = () => {
      console.log('Connected');
    };

    this.socket.onmessage = (event) => {
      console.log(event.data);
    };

    this.socket.onclose = () => {
      console.log('Disconnected');
    };
  }
}
