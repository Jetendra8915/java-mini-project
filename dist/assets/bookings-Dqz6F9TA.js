import{d as k,i as $,b as g,e,f as b,s as h}from"./api-DT2q2wgc.js";function w(a){if(!a)return"Not available";try{return new Date(a+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}catch{return a}}async function T(){if(k(),!$()){window.location.href="login.html?redirect=my-bookings.html";return}const a=document.getElementById("bookingsList");a.innerHTML='<p style="color:#a4a4b0;">Loading your bookings...</p>';async function c(){try{const n=await g("/bookings/my");y(Array.isArray(n)?n:[])}catch(n){a.innerHTML=`
                <div class="empty-state">
                    <h3>Unable to Load Bookings</h3>
                    <p>${e(n.message||"Please try again shortly.")}</p>
                    <a href="movies.html" class="btn btn-primary">Explore Movies →</a>
                </div>
            `}}function y(n){if(n.length===0){a.innerHTML=`
                <div class="empty-state">
                    <h3>No Bookings Yet</h3>
                    <p>You haven't booked any movie tickets yet. Start exploring movies!</p>
                    <a href="movies.html" class="btn btn-primary">Explore Movies →</a>
                </div>
            `;return}a.innerHTML="",n.forEach(t=>{const d=t.bookingStatus||"CONFIRMED",l=d==="CANCELLED",u=Array.isArray(t.seats)?t.seats.join(", "):"Not available",p=Array.isArray(t.food)?t.food:t.foodItems||[],m=p.length>0?p.map(i=>`
                    <div>${e(i.name)} × ${e(i.quantity)} — ${b(i.subtotal)}</div>
                `).join(""):"No food items",s=document.createElement("div");s.className="booking-card",s.innerHTML=`
                <div>
                    <span class="badge ${l?"cancelled":""}">${e(d)}</span>
                    <h3>${e(t.movie)}</h3>
                    <p><strong>Booking ID:</strong> ${e(t.bookingCode||t.bookingId)}</p>
                    <p><strong>Theatre:</strong> ${e(t.theatre)}</p>
                    <p><strong>Date:</strong> ${e(t.date)}</p>
                    <p><strong>Showtime:</strong> ${e(t.showtime)}</p>
                    <p><strong>Seats:</strong> ${e(u)}</p>
                    <p><strong>Total Amount:</strong> ${b(t.totalAmount)}</p>
                    <div class="booking-extra">
                        <p><strong>Food Orders:</strong></p>
                        <div class="food-list">${m}</div>
                        <p><strong>Payment:</strong> ${e(t.paymentStatus==="DEMO_CONFIRMED"?`Demo Payment Confirmed (${t.paymentMethod||"Demo"})`:t.paymentStatus||"Confirmed")}</p>
                    </div>
                </div>
                <div class="booking-actions">
                    <button type="button" class="btn btn-primary view-ticket-btn">View E-Ticket</button>
                    ${l?"":'<button type="button" class="btn btn-danger cancel-booking-btn">Cancel Booking</button>'}
                </div>
            `,s.querySelector(".view-ticket-btn").addEventListener("click",()=>{localStorage.setItem("currentBooking",JSON.stringify(t)),window.location.href=`booking-success.html?bookingId=${encodeURIComponent(t.bookingCode||t.id)}`});const o=s.querySelector(".cancel-booking-btn");o&&o.addEventListener("click",async()=>{if(window.confirm("Are you sure you want to cancel this booking? Your seats will be released.")){o.disabled=!0;try{const r=await g(`/bookings/${t.id}/cancel`,"PUT");r&&r.updatedUserPoints!==void 0&&localStorage.setItem("cineSmartPoints",String(r.updatedUserPoints)),h("Booking cancelled and seats released."),await c()}catch(r){h(r.message||"Failed to cancel booking.","error"),o.disabled=!1}}}),a.appendChild(s)})}await c()}async function E(){k();const a=document.getElementById("ticketContent"),c=document.getElementById("printTicketBtn");c&&c.addEventListener("click",()=>window.print());const n=new URLSearchParams(window.location.search).get("bookingId");let t=null;if(n&&$())try{t=await g(`/bookings/${encodeURIComponent(n)}`),localStorage.setItem("currentBooking",JSON.stringify(t))}catch{t=null}if(!t)try{t=JSON.parse(localStorage.getItem("currentBooking")||"null")}catch{t=null}if(!t){a.innerHTML=`
            <div class="ticket">
                <div class="empty-state">
                    <h2>No Booking Found</h2>
                    <p>Please book a movie ticket first.</p>
                    <a href="movies.html" class="btn btn-primary">Browse Movies →</a>
                </div>
            </div>
        `;return}const d=t.foodItems||t.food||[],l=t.seats||[],u=d.length>0?d.map(v=>`
            <div class="ticket-food-item">
                <span>${e(v.name)} × ${e(v.quantity)}</span>
                <span>₹${Number(v.price)*Number(v.quantity)}</span>
            </div>
        `).join(""):'<p style="color:#999;font-size:13px;">No food items ordered.</p>',p=Number(t.ticketTotal||t.seatTotal||0),m=Number(t.foodTotal||0),s=Number(t.convenienceFee||0),o=Number(t.gst??t.tax??0),i=Number(t.discount??t.rewardDiscount??0),r=Number(t.totalAmount??p+m+s+o-i);a.innerHTML=`
        <div class="ticket">
            <div class="ticket-top">
                <div>
                    <h2>${e(t.movie||"Movie Ticket")}</h2>
                    <p class="booking-id">
                        Booking ID: <span>${e(t.bookingCode||t.bookingId||"N/A")}</span>
                    </p>
                </div>
                <span class="badge ${t.bookingStatus==="CANCELLED"?"cancelled":""}">
                    ${e(t.bookingStatus||"CONFIRMED")}
                </span>
            </div>
            <div class="ticket-body">
                <div class="details-grid">
                    <div>
                        <p class="detail-label">THEATRE</p>
                        <p class="detail-value">${e(t.theatre||"Not available")}</p>
                    </div>
                    <div>
                        <p class="detail-label">DATE</p>
                        <p class="detail-value">${e(w(t.date))}</p>
                    </div>
                    <div>
                        <p class="detail-label">SHOW TIME</p>
                        <p class="detail-value">${e(t.showtime||"Not available")}</p>
                    </div>
                    <div>
                        <p class="detail-label">SEATS</p>
                        <p class="detail-value">${e(l.join(", ")||"Not available")}</p>
                    </div>
                    <div>
                        <p class="detail-label">NUMBER OF TICKETS</p>
                        <p class="detail-value">${l.length}</p>
                    </div>
                    <div>
                        <p class="detail-label">PAYMENT STATUS</p>
                        <p class="detail-value payment-status">${e(t.paymentStatus||"DEMO_CONFIRMED")}</p>
                    </div>
                </div>

                <h3 class="ticket-section-title">Food Orders</h3>
                ${u}

                <h3 class="ticket-section-title">Payment Summary</h3>
                <div class="price-row"><span>Ticket Amount</span><span>₹${p.toFixed(2)}</span></div>
                <div class="price-row"><span>Food Amount</span><span>₹${m.toFixed(2)}</span></div>
                <div class="price-row"><span>Convenience Fee</span><span>₹${s.toFixed(2)}</span></div>
                <div class="price-row"><span>GST (18% on fee)</span><span>₹${o.toFixed(2)}</span></div>
                <div class="price-row"><span>Rewards Discount</span><span>-₹${i.toFixed(2)}</span></div>
                <div class="price-row ticket-total-row"><span>Total Paid</span><span>₹${r.toFixed(2)}</span></div>
                <div class="price-row"><span>Payment Method</span><span>${e(t.paymentMethod||"Demo")}</span></div>
                ${t.pointsEarned?`<div class="price-row"><span>Reward Points Earned</span><span style="color:#38c98b;">+${t.pointsEarned} pts</span></div>`:""}
            </div>
            <div class="ticket-footer">
                Thank you for choosing CineSmart! Enjoy your movie experience.<br><br>
                <strong>Present this E-Ticket code at the auditorium entrance.</strong>
            </div>
        </div>
    `}const f=document.body.dataset.page;f==="my-bookings"?T():f==="booking-success"&&E();
