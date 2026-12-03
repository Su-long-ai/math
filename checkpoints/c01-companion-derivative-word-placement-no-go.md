# C01 checkpoint — broad same-pair companion derivative does not by itself give a word-level collision saving

**Status: PROVED operator-placement no-go for C04 CP94 Branch B. Scalar eighth remains OPEN.**

C04 CP94 starts from one heavy one-port discrete-derivative fibre
\[
A
=
\{s:
\partial_d\ell_e(s)=b\},
\qquad
|A|=K^{1-o(1)},
\]
for one fixed center state \(e\), one nonzero exact CRT translation \(d\),
and one genuine left-port derivative value \(b\).

On the **same ordered physical record pair**
\[
(s,s+d)
\]
it evaluates the companion derivative
\[
c(s)
=
\partial_d\rho_e(s)
=
\rho_e(s+d)\rho_e(s)^{-1}.
\]

Branch B proves
\[
\boxed{
\sum_c n(c)^2
\le
K^{-\delta}|A|^2,
\qquad
n(c)=\#\{s\in A:c(s)=c\}.
}
\tag{1}
\]

Equation (1) is a real physical collision saving.

The present checkpoint determines its proof-order scope:

\[
\boxed{
\text{(1) cannot be inserted for free into the current CP70/73 complete-word
scalar operator.}
}
\tag{2}
\]

The first loss occurs before the complete word is formed.

The complete word uses two **independent** outer leaves
\[
(s,u)
\]
and the label
\[
\Lambda_e(s,u)
=
\ell_e(s)\rho_e(u).
\tag{3}
\]

The companion label \(\rho_e(s)\) of the left leaf is not the right-port
label in (3).

Therefore broadness of
\[
\rho_e(s+d)\rho_e(s)^{-1}
\]
does not impose an equality constraint on two word configurations whose
left derivative is \(b\).

Retaining \(c(s)\) as an orthogonal pair-state decoration is legal, but
recovering the original scalar requires coherent synthesis over \(c\).
That synthesis can lose exactly the effective-support factor which (1)
appears to save.

A sharp abstract model realizes this loss.

Hence CP94 Branch B needs one additional physical intertwining theorem:

> identify the same-record companion derivative \(c(s)\) with an already
> retained coordinate of the actual two-port scalar state, or prove a lower
> bound directly on a companion-refined two-port object.

Without such an identity, (1) is a support inverse, not a scalar saving.

---

## 1. Where the complete word forgets the companion label

For one center pair \(e\), write the genuine one-port label measures
\[
\mu_e^L(g)
=
\sum_{s:\ell_e(s)=g}w_s,
\]
\[
\mu_e^R(h)
=
\sum_{u:\rho_e(u)=h}w_u.
\]

The positive complete-word measure is
\[
\boxed{
\sigma_e
=
\mu_e^L*\mu_e^R.
}
\tag{4}
\]

Equivalently
\[
\sigma_e(z)
=
\sum_{s,u}
w_sw_u\,
1_{\{\ell_e(s)\rho_e(u)=z\}}.
\tag{5}
\]

The two summation variables are independent physical outer leaves.

For a left leaf \(s\), the full record does determine both
\[
\ell_e(s)
\quad\text{and}\quad
\rho_e(s).
\]
So the joint vertex label
\[
s\mapsto(\ell_e(s),\rho_e(s))
\]
may be retained without copying the record.

But (5) projects that joint label to its first coordinate before pairing
with an independently chosen right leaf \(u\).

Thus the scalar architecture is
\[
\boxed{
(\ell_e(s),\rho_e(s))
\longmapsto
\ell_e(s)
\quad\text{on the left role},
}
\tag{6}
\]
and symmetrically
\[
(\ell_e(u),\rho_e(u))
\longmapsto
\rho_e(u)
\quad\text{on the right role}.
\tag{7}
\]

The companion derivative in CP94 lives in the coordinate discarded by (6).

---

## 2. The heavy derivative pair state

Fix \(d\).

A left ordered pair
\[
x=(s,s+d)
\]
has the deterministic two-port derivative state
\[
\boxed{
D_e(x)
=
\left(
\partial_d\ell_e(s),
\partial_d\rho_e(s)
\right)
=
(b,c(s)).
}
\tag{8}
\]

This is a genuine **pair-state-attached** label.

No copy map is needed to attach \(c(s)\) once the pair \(x\) already exists.

The CP94 Branch-B statement (1) is exactly the assertion that among the
pair states with first coordinate \(b\), the second coordinate has
fixed-power effective support.

So (1) is perfectly typed at the pair-state level.

---

## 3. Why the one-port S4 trace does not automatically use c

C01's one-port \(S_4\) expansion naturally pairs two outer ordered pairs
\[
x=(s_1,s_2),
\qquad
y=(s_4,s_3).
\]

The existing physical frequency average imposes equality of the one-port
relative label
\[
L_r(x)=L_{r'}(y)
\]
in
\[
G_q.
\]

On the heavy derivative fibre this can specialize to equality of the first
coordinate \(b\).

But no existing one-port character/frequency imposes
\[
c(x)=c(y).
\]

If \(c\) is retained merely as an orthogonal decoration of the input pair
state, the adjacency operator still connects all \(c\)-blocks compatible
with the same first label.

Therefore replacing the original trace by its \(c\)-diagonal part would
delete positive off-diagonal terms and is not an upper bound for the scalar
coherent energy.

Equation (1) only counts the diagonal
\[
c(x)=c(y).
\]
The scalar one-port trace can also contain every
\[
c(x)\ne c(y)
\]
pair.

---

## 4. Why the complete two-port word still does not use the same c

One may hope that the right port of the complete word supplies the missing
coordinate.

It does not, at the current proof order.

For the left pair
\[
x=(s,s+d),
\]
CP94's companion derivative is built from
\[
\rho_e(s),\rho_e(s+d).
\]

But the complete word uses an independent right pair
\[
(u,u')
\]
and hence the right derivative
\[
\rho_e(u')\rho_e(u)^{-1}.
\]

There is no identity in the current ledger forcing
\[
(u,u')=(s,s+d)
\]
or forcing their right derivatives to agree.

The earlier role-separated sharpness model shows that the left and right
outer populations may even be physically disjoint while the word Young
bound remains sharp.

Thus the word convolution does not turn CP94's same-record companion label
into a second orthogonal coordinate.

---

## 5. Coherent synthesis over c can cost the whole apparent saving

Refine the left heavy pair-state amplitude by companion derivative:
\[
F
=
\sum_c F_c.
\]

The refined square-function mass is
\[
\sum_c\|F_c\|^2.
\]

The scalar unrefined amplitude is the coherent synthesis
\[
\left\|\sum_cF_c\right\|^2.
\]

There is no general inequality
\[
\left\|\sum_cF_c\right\|^2
\lesssim
\sum_c\|F_c\|^2
\]
without orthogonality.

Cauchy only gives
\[
\left\|\sum_cF_c\right\|^2
\le
R_c
\sum_c\|F_c\|^2,
\tag{9}
\]
where \(R_c\) is the number/effective number of active \(c\)-blocks.

Branch B says precisely that \(R_c\) is polynomially large.

So blindly retaining \(c\) and synthesizing it later can cancel the
\(K^{-\delta}\) collision gain.

---

## 6. Sharp abstract model

Take
\[
m=K^\delta
\]
companion colours and split the heavy left pair states evenly:
\[
|A_c|=|A|/m.
\]

Then
\[
\sum_c n(c)^2
=
m\left(\frac{|A|}{m}\right)^2
=
\frac{|A|^2}{m}
=
K^{-\delta}|A|^2,
\]
so CP94 Branch B is saturated.

Now choose one fixed Hilbert vector
\[
v\ne0
\]
and let every colour block contribute the same normalized direction:
\[
F_c
=
\frac{|A|}{m}v.
\]

Then
\[
\sum_c\|F_c\|^2
=
\frac{|A|^2}{m}\|v\|^2,
\]
but
\[
\left\|\sum_cF_c\right\|^2
=
|A|^2\|v\|^2.
\]

Thus coherent synthesis loses exactly the factor
\[
m=K^\delta.
\]

This model is compatible with an independent right-role reservoir:
the right word factor can be chosen identically for every \(c\).

Therefore (1) alone cannot improve the complete-word scalar norm.

---

## 7. First exact map where the information is lost

At full-record level,
\[
s\mapsto(\ell_e(s),\rho_e(s))
\]
is deterministic and no information is lost.

The first destructive map is the role projection
\[
\boxed{
(\ell,\rho)
\mapsto\ell
}
\tag{10}
\]
when the same full record is inserted as a **left** outer leaf in the word
measure.

After (10), the companion value can no longer be recovered from the scalar
left marginal.

The subsequent convolution with an independent right marginal only makes
the loss permanent.

So the CP94 Branch-B saving must be inserted **before or instead of** (10),
not after \(\sigma_e\) has been formed.

---

## 8. Legal ways to use Branch B

There are three type-correct possibilities.

### A. Companion-refined lower

Prove the original scalar excess has a lower bound on an object which
retains
\[
(\ell_e(s),\rho_e(s))
\]
for the same physical left record before the role projection.

Then the CP94 collision estimate may act on the true pair-state label
\[
(b,c).
\]

### B. Physical intertwiner

Prove that on the synchronized exact-\(h\), fixed-lift heavy derivative
family, the same-record companion derivative
\[
c(s)
\]
is a deterministic bounded-fibre function of an already-retained scalar
two-port coordinate.

Then no new synthesis is needed.

### C. Companion-complete concentration

If Branch A of CP94 holds instead, both
\[
b,\quad c_*
\]
are already fixed on the same record pairs.  That branch is curve-scale and
belongs to the two-port algebraic / terminal-carrier ledger.

---

## 9. Consequence for routing

CP94 is still useful, but its two alternatives have different statuses.

### Branch A
A genuine same-pair companion-complete fixed-lift fibre:
\[
(d,b,c_*)
\]
heavy on \(K^{1-\delta-o(1)}\) physical pairs.

This is legally routed to the existing two-port rank / exact-curve
machinery.

### Branch B
A genuine broad same-pair companion derivative:
\[
R_{\rm comp}^{\rm eff}\ge K^\delta.
\]

This is **not yet a scalar saving**.

It identifies the exact missing operator:
the proof currently projects the full physical left record to one port
before exploiting the companion coordinate.

The next useful theorem is therefore an intertwining / lower-bound theorem,
not another local fibre estimate.

No global STATUS.md / HANDOFF.md edit is made.
