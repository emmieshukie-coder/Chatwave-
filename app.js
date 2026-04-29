<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chatwave</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- LOGIN SCREEN -->
  <div id="loginScreen">
    <h1>🌊 Welcome to Chatwave</h1>
    <input type="text" id="usernameInput" placeholder="Enter your name" autocomplete="off">
    <button id="loginBtn">Start Chatting</button>
    <p>Your name is saved on this device only</p>
  </div>

  <!-- CHAT APP -->
  <div id="chatApp" style="display: none;">
    
    <!-- SIDEBAR -->
    <div id="sidebar">
      <h2>
        Chatwave 
        <button id="logoutBtn">Logout</button>
      </h2>
      
      <div class="chat-list">
        <div class="chat-item" data-id="alice" data-name="Alice" data-avatar="A">
          <div class="avatar">A</div>
          <div class="chat-info">
            <div class="chat-name">Alice</div>
            <div class="chat-preview">Hey, how are you?</div>
          </div>
        </div>

        <div class="chat-item" data-id="bob" data-name="Bob" data-avatar="B">
          <div class="avatar">B</div>
          <div class="chat-info">
            <div class="chat-name">Bob</div>
            <div class="chat-preview">Are you free today?</div>
          </div>
        </div>

        <div class="chat-item" data-id="uganda" data-name="Uganda Devs" data-avatar="U">
          <div class="avatar">U</div>
          <div class="chat-info">
            <div class="chat-name">Uganda Devs</div>
            <div class="chat-preview">Meeting at 5pm</div>
          </div>
        </div>
      </div>
    </div>

    <!-- CHAT WINDOW -->
    <div id="chatWindow">
      
      <!-- CHAT HEADER -->
      <div id="chatHeader">
        <button id="backBtn">←</button>
        <div class="avatar" id="chatAvatar">?</div>
        <div>
          <div id="chatName">Select a chat</div>
          <div id="chatStatus">Online</div>
        </div>
      </div>

      <!-- MESSAGES AREA -->
      <div id="chatPlaceholder">
        <h2>Welcome to Chatwave</h2>
        <p>Select a chat to start messaging</p>
      </div>
      
      <div id="messages"></div>

      <!-- INPUT AREA WITH 4 BUTTONS -->
      <div id="inputArea">
        <button id="emojiBtn" class="input-btn">😊</button>
        
        <div class="input-wrapper">
          <button id="attachBtn" class="input-btn">📎</button>
          <input type="text" id="messageInput" placeholder="Message" disabled autocomplete="off">
          <button id="cameraBtn" class="input-btn">📷</button>
        </div>
        
        <button id="sendBtn" class="input-btn mic-btn" style="display: none;">➤</button>
        <button id="micBtn" class="input-btn mic-btn">🎤</button>
      </div>

    </div>
  </div>

  <!-- HIDDEN FILE INPUTS FOR ATTACHMENT AND CAMERA -->
  <input type="file" id="fileInput" accept="image/*,video/*,audio/*,.pdf,.doc,.docx" style="display: none;">
  <input type="file" id="cameraInput" accept="image/*" capture="environment" style="display: none;">

  <script src="app.js"></script>
</body>
</html>