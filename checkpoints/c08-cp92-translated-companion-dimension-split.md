# C08 verifier — CP92 translated companion synchronization is curve-scale only when the two exact record edges coincide

**Status: PROVED dimension/scope correction and exact diagonal classification. Scalar eighth remains OPEN on the genuinely translated four-record branch.**

C04 checkpoint 92 synchronizes the two rich one-port autocorrelations onto one common base state.  It gives fixed

\[
f,\qquad d_L,\ d_R,\ t,\qquad c\ne1
\]

and a near-linear set of canonical strip states \(x\) such that

\[
\partial_{d_L}\ell_f(x)=c,
\qquad
\partial_{d_R}\rho_f(x+t)=c^{-1}.
\tag{1}
\]

The four physical strip records are

\[
x,\quad x+d_L,\quad x+t,\quad x+t+d_R,
\tag{2}
\]

with exact upper pair scores

\[
S,\quad S+T_L,\quad S+T_0,\quad S+T_0+T_R.
\tag{3}
\]

This is a genuine strengthening of two unrelated autocorrelations.

However, unless the two translated exact record edges in (1) are literally the same unordered record pair, the current characteristic-zero equations are **not** curve-scale.

If the four record positions in (2) contain \(m\) distinct physical records, then before the two derivative labels are imposed the fixed-translation ambient variety has dimension

\[
\boxed{2m+1.}
\tag{4}
\]

The two \(G_q\)-valued derivative equations contribute at most four scalar rational equations. Therefore every nonempty irreducible fixed-label fibre has dimension at least

\[
\boxed{2m-3.}
\tag{5}
\]

Consequently:

- \(m=4\): fibre dimension at least \(5\);
- \(m=3\): fibre dimension at least \(3\);
- \(m=2\): curve-scale is dimensionally possible.

Moreover \(m=2\) occurs exactly in the two obvious edge-coincidence patterns:

\[
\boxed{
t=0,\qquad d_R=d_L
}
\tag{6}
\]

(same oriented record edge), or

\[
\boxed{
t=d_L,\qquad d_R=-d_L
}
\tag{7}
\]

(the right record edge is the reverse of the left one).

Thus the CP92 general translated word

\[
\ell_f(x+d_L)\rho_f(x+t+d_R)
=
\ell_f(x)\rho_f(x+t)
\]

must not be sent directly to the existing exact-curve/cross-prime theorem merely because both ports are present.

The correct split is:

1. **same-edge / reverse-edge diagonal (6)–(7):** companion-complete fixed-lift data are genuinely curve-scale and may be attacked by the existing two-port algebraic machinery;
2. **one shared endpoint but three distinct records:** ambient fibre remains at least three-dimensional;
3. **four distinct records:** ambient fibre remains at least five-dimensional.

The last two branches require the synchronized integer/CRT sampling itself, or additional exact physical equations.  A bare resultant of the two derivative identities cannot produce the terminal curve.

---

## 1. One fixed-level record is three-dimensional

Let

\[
V_h
=
\{r=(a,a_2;v,v_2):
P(a)+P(a_2)-P(v)-P(v_2)=h\}.
\]

On every live component,

\[
\dim V_h=3.
\tag{8}
\]

This is the same record variety used in C04 checkpoint 91.

---

## 2. Fixed score translations among \(m\) distinct records

Take \(m\) distinct record states

\[
r_1,\ldots,r_m\in V_h
\]

whose exact upper pair scores are prescribed affine translates of one base score \(S\):

\[
S(r_i)=S+\Delta_i,
\qquad
\Delta_1=0,
\]

with the \(\Delta_i\) fixed integers coming from the canonical CRT translations.

The product \(V_h^m\) has dimension \(3m\).

Fixing the score differences

\[
S(r_i)-S(r_1)=\Delta_i,
\qquad i=2,\ldots,m,
\]

gives at most \(m-1\) independent nonconstant equations.

Hence every nonempty component has dimension at least

\[
\boxed{
3m-(m-1)=2m+1.
}
\tag{9}
\]

On the generic score-translation chart equality holds.

This is the characteristic-zero ambient dimension before one-port derivative labels.

---

## 3. The two physical derivative labels give four scalars

The left derivative equation is

\[
\ell_f(r_2)\ell_f(r_1)^{-1}=c
\in \mathbf G_a\times\mathbf G_m.
\]

It supplies at most two scalar rational equations.

The right derivative equation is

\[
\rho_f(r_4)\rho_f(r_3)^{-1}=c^{-1},
\]

again at most two scalar equations.

Therefore fixed \((c,c^{-1})\) cuts the ambient dimension by at most four:

\[
\boxed{
\dim \mathcal F
\ge
(2m+1)-4
=
2m-3.
}
\tag{10}
\]

This proves (5).

Uniform exact pair-score multiplicity does not alter this algebraic dimension; it is an arithmetic theorem on the sparse integer root set.

---

## 4. Exact classification of the two-record case

The two exact record edges are

\[
E_L=(x,\ x+d_L),
\qquad
E_R=(x+t,\ x+t+d_R).
\]

For their union to contain only two record states, the unordered pairs must be equal:

\[
\{x,x+d_L\}
=
\{x+t,x+t+d_R\}.
\tag{11}
\]

There are exactly two bijections.

### Same orientation

\[
x=x+t,
\qquad
x+d_L=x+t+d_R.
\]

Hence

\[
\boxed{
t=0,\qquad d_R=d_L.
}
\tag{12}
\]

### Reversed orientation

\[
x=x+t+d_R,
\qquad
x+d_L=x+t.
\]

Hence

\[
\boxed{
t=d_L,\qquad d_R=-d_L.
}
\tag{13}
\]

No other two-record pattern exists.

In case (12), both ports evaluate the same ordered target-record transition.

In case (13), the right derivative evaluates the reverse transition, exactly consistent with the inverse group label in (1).

So these are the two legitimate companion-complete diagonals.

---

## 5. Three-record overlap patterns

If exactly one endpoint is shared between \(E_L\) and \(E_R\), then \(m=3\).

Examples include

\[
t=0,\qquad d_R\ne d_L,
\]

or

\[
t=d_L,\qquad d_R\ne-d_L,
\]

and the analogous equality of the other endpoint.

Equation (10) gives

\[
\boxed{\dim\mathcal F\ge3.}
\tag{14}
\]

Thus sharing one physical record does **not** make the data curve-scale.

One still needs two additional exact physical equations, or a genuinely arithmetic incidence theorem on the synchronized strip.

---

## 6. Four-record branch

If

\[
\{x,x+d_L\}
\cap
\{x+t,x+t+d_R\}
=
\varnothing,
\]

then \(m=4\).

The fixed exact-score pattern (3) gives three independent score translations inside \(V_h^4\), so

\[
\dim X_{\rm trans}=12-3=9.
\]

After the two full derivative labels,

\[
\boxed{
\dim \mathcal F\ge5.
}
\tag{15}
\]

Therefore the general CP92 identity is a high-dimensional algebraic relation over characteristic zero.

Its strength comes from the fact that the synchronized CRT strip contributes near-linearly many **integer points indexed by distinct exact base scores**, not from low ambient dimension.

---

## 7. Physical implication of uniform exact-score fibres

Although the algebraic fibre is high-dimensional, the physical strip is arithmetically sparse.

For one fixed exact score \(S\), C08's uniform theorem gives only

\[
M^{o(1)}
\]

physical records at level \(h\).

Therefore fixing the base score \(S\) in (3) leaves only

\[
M^{o(1)}
\]

physical four-record configurations.

Hence a CP92 family of size

\[
K^{1-o(1)}
\]

necessarily uses

\[
\boxed{
K^{1-o(1)}
}
\tag{16}
\]

distinct exact base scores \(S\).

This is the correct arithmetic content of the general translated branch.

Any successful closure must therefore prove one of:

1. the fixed derivative identity allows only subpower-many exact base scores;
2. many exact scores force a bounded-degree exact carrier after using the synchronized p/q congruences;
3. the only near-linear score families are the two curve-scale diagonals (12)–(13) or already-paid reflection/isogeny carriers;
4. construct a genuine synchronized cubic counterfamily.

---

## 8. Corrected successor

Do not attempt a direct resultant of CP92's four-record equations and call the result a curve.

First split the exact translation pattern by the number of distinct records.

### Branch A: two-record diagonal

Use (12) or (13).  Here the companion-complete fixed-lift equations are dimensionally curve-scale.  Prove generic rank four on the five-dimensional fixed-\(U\) pair variety and classify its rank-drop components.

### Branch B: three-record overlap

At least three algebraic dimensions remain.  Retain the shared record and seek two additional exact companion equations from the synchronized strip.

### Branch C: four-record translated word

Treat the near-linear set of exact base scores as the main variable.  The missing theorem is arithmetic/CRT:

\[
\boxed{
\text{near-linear exact }S\text{-support}
+
\text{fixed }(T_L,T_0,T_R)
+
\text{fixed two-port derivatives}
\Longrightarrow
\text{paid exact carrier or contradiction.}
}
\]

No new Fourier projector or generic-curve claim is introduced.

No global STATUS.md or HANDOFF.md edit is made.
