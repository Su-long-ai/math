# C08 checkpoint 20 — joint collision energy is an averaged two-port Schatten fourth moment

**Status: PROVED exact operator identity. Scalar eighth remains OPEN.**

Checkpoint 18 introduces the genuine joint voltage/one-character collision
energy
\[
\mathcal E_{H,\nu}
=
\sum_{H,\nu}M_{H,\nu}^2
=
\frac1{p(p-1)}
\sum_{\xi,\chi}|\mathcal F(\xi,\chi)|^2.
\]

Checkpoint 19 proves subpower eighth-edge closing multiplicity, but its
seven-free-edge weighted corollary is too crude for the real reciprocal-row
normalization.

This checkpoint removes that flattening.

A common-boundary four-edge word is already the product of two genuine
two-port walks with the same ordered graph boundary.  Its physical voltage
and one-character holonomy are the **relative** invariants of the two walks.
Therefore the joint Fourier transform \(\mathcal F(\xi,\chi)\) is exactly the
Hilbert--Schmidt square of one twisted two-port walk matrix.

Consequently
\[
\boxed{
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{S_2}^4.
}
\]

Moreover the exact center-state factorization survives:
\[
\boxed{
K_{\xi,\chi}
=
X_{\xi,\chi}D Y_{\xi,\chi}.
}
\]

Thus the remaining center/prefix replication problem is a concrete averaged
Schatten-\(4\) estimate for the existing two-port operator.  No prefix copy
map is needed.

---

## 1. One two-port walk and its half-invariants

Fix the same genuine exact level \(t_0\) as in checkpoints 18--19.

A retained physical two-port walk \(W\) consists of

- a full center record \(r\);
- one port-1 neighbor record \(s\);
- one port-2 neighbor record \(u\);
- an ordered graph boundary \((a,b)\);
- two decorated crossed transitions
  \[
  e_1(W),e_2(W).
  \]

Its positive reciprocal-row weight is
\[
\omega(W)
=
\omega_1(r,s)\omega_2(r,u),
\tag{1}
\]
where, in the exact C03/C02 normalization,
\[
\omega_1(r,s)=\frac1{N_rN_{g(s)}},
\qquad
\omega_2(r,u)=\frac1{N_rN_{g(u)}}.
\tag{2}
\]

Let the oriented edge signs on the first half of the closed word be
\(\epsilon_1,\epsilon_2\).

Define the walk voltage
\[
\boxed{
Z(W)
=
\epsilon_1\zeta(e_1(W))
+
\epsilon_2\zeta(e_2(W))
\in\mathbf F_p,
}
\tag{3}
\]
and the walk one-character phase
\[
\boxed{
Q(W)
=
\nu(e_1(W))^{\epsilon_1}
\nu(e_2(W))^{\epsilon_2}
\in\mathbf F_p^\times.
}
\tag{4}
\]

These are physical functions of the decorated walk.

---

## 2. A four-edge common-boundary word is a relative pair of walks

Let \(W,W'\) be two retained walks with the same ordered graph boundary
\((a,b)\).

The corresponding four-edge closed word \(C=(W,W')\) traverses the second
walk in the opposite orientation.  Hence its total physical invariants are
\[
\boxed{
H(C)=Z(W)-Z(W'),
}
\tag{5}
\]
and
\[
\boxed{
\nu(C)=Q(W)\,Q(W')^{-1}.
}
\tag{6}
\]

Changing the fixed orientation convention only replaces both formulas by
the equivalent signed/conjugated versions; the relative structure is
unchanged.

The word weight is exactly
\[
\boxed{
w(C)=\omega(W)\omega(W').
}
\tag{7}
\]

Thus the positive common-boundary family used in checkpoint 18 is already a
Gram family of two-port walks.

---

## 3. Twisted two-port walk matrix

For one additive frequency
\[
\xi\in\mathbf F_p
\]
and one actual multiplicative character
\[
\chi\in\widehat{\mathbf F_p^\times},
\]
define the twisted boundary matrix
\[
\boxed{
K_{\xi,\chi}(a,b)
=
\sum_{W:\,\partial W=(a,b)}
\omega(W)
e_p\!\bigl(\xi Z(W)\bigr)
\chi\!\bigl(Q(W)\bigr).
}
\tag{8}
\]

No normalization factor is inserted here.

Expand its squared modulus:
\[
\begin{aligned}
|K_{\xi,\chi}(a,b)|^2
={}&
\sum_{\substack{W,W'\\
\partial W=\partial W'=(a,b)}}
\omega(W)\omega(W')
\\
&\times
e_p\!\bigl(\xi(Z(W)-Z(W'))\bigr)
\chi\!\bigl(Q(W)Q(W')^{-1}\bigr).
\end{aligned}
\tag{9}
\]

Using (5)--(7), this is precisely the Fourier-weighted sum of physical
four-edge words with boundary \((a,b)\).

Summing the boundary gives
\[
\boxed{
\|K_{\xi,\chi}\|_{HS}^2
=
\sum_{C\in\mathcal C}
w(C)
e_p\!\bigl(\xi H(C)\bigr)
\chi\!\bigl(\nu(C)\bigr)
=
\mathcal F(\xi,\chi).
}
\tag{10}
\]

In particular \(\mathcal F(\xi,\chi)\) is automatically nonnegative real in
this Gram realization, despite its Fourier expression.

This identity is stronger than an abstract transform of the word cells: it
places the signed variables **before** the common-boundary square.

---

## 4. Exact Schatten fourth-moment representation

Checkpoint 18 gives
\[
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\mathcal F(\xi,\chi)|^2.
\]

Insert (10):
\[
\boxed{
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4.
}
\tag{11}
\]

Thus the joint collision energy is the averaged fourth power of the
Schatten-\(2\) norm of the genuine twisted two-port operator.

The lower bound from checkpoint 18 becomes
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4
\ge
n^{16\delta-o(1)}.
}
\tag{12}
\]

This is now an operator lower bound on the same center-state space used by
C03, with no prefix enumeration.

---

## 5. The center-state factorization survives the twist

Use C03's exact two-port intermediate state
\[
\mathcal I
=
\{(r,0)\}
\sqcup
\{(r,\sigma)\},
\]
where \(\sigma\) is the exact cross-code and
\[
D(r,0)=+1,
\qquad
D(r,\sigma)=-1.
\]

The untwisted cross-code walk matrix is
\[
M=XDY.
\]

For one port-1 decorated edge \(e_1(r,s)\), define
\[
\phi_{\xi,\chi}^{(1)}(r,s)
=
e_p\!\bigl(\xi\epsilon_1\zeta(e_1(r,s))\bigr)
\chi\!\bigl(\nu(e_1(r,s))^{\epsilon_1}\bigr),
\tag{13}
\]
and analogously
\[
\phi_{\xi,\chi}^{(2)}(r,u)
=
e_p\!\bigl(\xi\epsilon_2\zeta(e_2(r,u))\bigr)
\chi\!\bigl(\nu(e_2(r,u))^{\epsilon_2}\bigr).
\tag{14}
\]

Because
\[
e_p(\xi Z(W))\chi(Q(W))
=
\phi_{\xi,\chi}^{(1)}(r,s)
\phi_{\xi,\chi}^{(2)}(r,u),
\tag{15}
\]
the walk twist factors portwise.

Define \(X_{\xi,\chi}\) by replacing every summand of the left port
distribution in \(X\) by its multiplier (13), and define
\(Y_{\xi,\chi}\) similarly with (14).

The cross-code inclusion/exclusion sign is unchanged.  Therefore
\[
\boxed{
K_{\xi,\chi}
=
X_{\xi,\chi}D Y_{\xi,\chi}.
}
\tag{16}
\]

All multipliers have modulus one, and the full center record remains an
orthogonal intermediate coordinate.  Exact lifts, A02/B03 labels and any
further support restrictions may remain as Hilbert decorations exactly as
in C03.

---

## 6. Why checkpoint 20 removes the prefix-copy formulation

A prefix flattening would store three edges of a four-edge word in one large
coordinate.  The same physical center or closing edge can then be copied
into many prefix states, and bounding that copy norm becomes difficult.

Equation (16) never creates that coordinate.

The two-port word is built by composing two port analysis/synthesis maps
through the original center state.  The collision energy is then measured
by the Schatten quantity (11).

Hence the unresolved problem is not
\[
\text{how many prefixes contain one edge?}
\]
but the exact operator question
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}D Y_{\xi,\chi}\|_{HS}^4
\ \ ?\
}
\tag{17}
\]

with the true reciprocal-row weights already inside \(X,Y\).

This is a strictly better-typed successor.

---

## 7. Immediate norm consequences and the real remaining gain

C03 checkpoint 43 gives the untwisted positive bounds
\[
\|X\|_{HS}^2\ll B_tJ_t,
\qquad
\|Y\|_{HS}^2\ll B_tJ_t.
\tag{18}
\]

Since the twists are unit-modulus at the atom level, the same positive
majorants give, for every \((\xi,\chi)\),
\[
\|X_{\xi,\chi}\|_{HS}^2\ll B_tJ_t,
\qquad
\|Y_{\xi,\chi}\|_{HS}^2\ll B_tJ_t.
\tag{19}
\]

Consequently the completely phase-blind estimate only yields
\[
\|K_{\xi,\chi}\|_{HS}^2
\le
\|X_{\xi,\chi}\|_{HS}^2
\|Y_{\xi,\chi}\|_{HS}^2
\ll
B_t^2J_t^2.
\tag{20}
\]

This is exactly the old positive carrier bound and gives no new signed
saving.

Therefore the next theorem must use the \((\xi,\chi)\)-average **inside one
port operator** before (20), not after it.

The available local input is now ideal for that task:

- fixed source + boundary + one-character phase has bounded companion fibre;
- fixed source pair + boundary + quotient holonomy has bounded vertical
  codegree;
- genuine weighted-voltage + one-character joint target fibre is
  \(M^{o(1)}\).

The next C08 target is an averaged port \(S_4\) or mixed
\(S_4\)-\(S_2\) estimate for \(X_{\xi,\chi}\) (and symmetrically \(Y\))
with the original \(1/(N_rN_s)\) weights.

No further voltage-projector construction is required: (11) already supplies
the genuine joint average.
