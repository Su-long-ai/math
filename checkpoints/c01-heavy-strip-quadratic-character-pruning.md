# C01 checkpoint — the quadratic native character cannot carry a deep sub-square-root heavy-strip lower

**Status: PROVED bad-character pruning inside the genuine joint heavy-strip transform. Scalar eighth remains OPEN.**

The rooted native hyperbola theorem identifies one exact nonprincipal
exception:

- for nonquadratic \(\chi\), the petal-petal native kernel reduces to the
  \(\chi^2\)-Paley kernel;
- for the quadratic character \(\chi_2\), \(\chi_2^2=1\), so the rooted
  hyperbola can support complete rank-one coherence.

This exception is real locally, but it is only **one character** in the
actual heavy-strip joint Parseval average.

On a synchronized strip with \(T\) live ordered pair atoms, the normalized
contribution of any one prescribed multiplicative character is at most
\[
\boxed{\frac{T^2}{q-1}.}
\]

Hence whenever
\[
T=o(q),
\]
the quadratic character contributes only \(o(T)\), while the full
nonprincipal joint variance on the sub-square-root branch is \(\gg T\).

Therefore deep inside the sub-square-root regime the signed lower is forced
onto nonquadratic characters.  The quadratic rank-one exception can only be
relevant in the near-threshold window \(T\asymp q\), equivalently
\(K\asymp q^{1/2}\) for an unweighted \(K\)-leaf book.

No second character is introduced; this is only a decomposition of the
already-present physical character average.

---

## 1. Joint cells on one heavy strip

Use the genuine heavy-strip labels
\[
(\tau,H,c)
\in
\mathbf F_q\times\mathbf F_q\times\mathbf F_q^\times
\]
and counts
\[
N_{\tau,H,c}\ge0.
\]

Put
\[
N_{\tau,H}
=
\sum_{c\ne0}N_{\tau,H,c}
\]
and
\[
T
=
\sum_{\tau,H,c}N_{\tau,H,c}
=
\sum_{\tau,H}N_{\tau,H}.
\tag{1}
\]

For
\[
\gamma,\xi\in\mathbf F_q,
\qquad
\chi\in\widehat{\mathbf F_q^\times},
\]
define the already-physical joint transform
\[
S_{\gamma,\xi,\chi}
=
\sum_{\tau,H,c}
N_{\tau,H,c}
e_q(\gamma\tau+\xi H)\chi(c).
\tag{2}
\]

---

## 2. Exact contribution of one fixed character

Fix one multiplicative character \(\chi\), principal or not.

Additive Parseval in \((\tau,H)\) gives
\[
\frac1{q^2}
\sum_{\gamma,\xi}
|S_{\gamma,\xi,\chi}|^2
=
\sum_{\tau,H}
\left|
\sum_{c\ne0}
\chi(c)N_{\tau,H,c}
\right|^2.
\tag{3}
\]

In the normalization used by the full joint average, define
\[
\mathcal V_\chi
:=
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
|S_{\gamma,\xi,\chi}|^2.
\tag{4}
\]

Since \(|\chi(c)|=1\),
\[
\left|
\sum_c\chi(c)N_{\tau,H,c}
\right|
\le
N_{\tau,H}.
\]
Therefore
\[
\mathcal V_\chi
\le
\frac1{q-1}
\sum_{\tau,H}N_{\tau,H}^2.
\tag{5}
\]

Finally
\[
\sum_{\tau,H}N_{\tau,H}^2
\le
\left(\sum_{\tau,H}N_{\tau,H}\right)^2
=
T^2,
\]
so
\[
\boxed{
\mathcal V_\chi
\le
\frac{T^2}{q-1}.
}
\tag{6}
\]

This is uniform in the chosen character.

---

## 3. A bounded menu of bad characters is also negligible

Let
\[
\mathcal X_{\rm bad}
\subset
\widehat{\mathbf F_q^\times}
\]
be any prescribed set of \(B\) characters.

Summing (6),
\[
\boxed{
\sum_{\chi\in\mathcal X_{\rm bad}}
\mathcal V_\chi
\le
\frac{B\,T^2}{q-1}.
}
\tag{7}
\]

Thus any \(O(1)\) exceptional character menu costs only
\[
O(T^2/q)
\]
in the normalized joint variance.

This applies in particular to:

- the quadratic character;
- any fixed finite collection of small-order characters isolated by a later
  algebraic argument.

---

## 4. Compare with the heavy-strip nonprincipal lower

The genuine joint nonprincipal variance is
\[
\mathcal V_{\rm np}
=
\sum_{\chi\ne1}\mathcal V_\chi.
\]

The heavy-strip Parseval checkpoint proves
\[
\boxed{
\mathcal V_{\rm np}
\ge
T-\frac{T^2}{q-1}.
}
\tag{8}
\]

Assume
\[
T\le\varepsilon(q-1)
\tag{9}
\]
with
\[
0<\varepsilon<1.
\]

Then
\[
\mathcal V_{\rm np}
\ge
(1-\varepsilon)T.
\tag{10}
\]

For a bad-character menu of size \(B\), (7) gives
\[
\sum_{\chi\in\mathcal X_{\rm bad}}\mathcal V_\chi
\le
B\varepsilon T.
\tag{11}
\]

Hence the good characters carry
\[
\boxed{
\sum_{\substack{\chi\ne1\\
\chi\notin\mathcal X_{\rm bad}}}
\mathcal V_\chi
\ge
(1-(B+1)\varepsilon)T.
}
\tag{12}
\]

Whenever
\[
\varepsilon<\frac1{2(B+1)},
\]
at least half of the full \(T\)-scale remains on good nonprincipal
characters.

---

## 5. Quadratic exception

Take
\[
\mathcal X_{\rm bad}=\{\chi_2\},
\qquad B=1.
\]

Then
\[
\boxed{
\mathcal V_{\chi_2}
\le
\frac{T^2}{q-1}.
}
\tag{13}
\]

If
\[
T\le\frac{q-1}{4},
\]
the total nonprincipal lower is at least
\[
\frac34T,
\]
while the quadratic contribution is at most
\[
\frac14T.
\]

Therefore
\[
\boxed{
\sum_{\substack{\chi\ne1\\\chi\ne\chi_2}}
\mathcal V_\chi
\ge
\frac12T.
}
\tag{14}
\]

So a genuine **nonquadratic** native character carries a normalized joint
mode at \(T\)-scale average.

More strongly, if
\[
T\le q^{1-\eta}
\]
for fixed \(\eta>0\), then
\[
\mathcal V_{\chi_2}
\le
q^{-\eta+o(1)}T,
\tag{15}
\]
so the quadratic character is power-negligible.

---

## 6. Translation to strip length

For an unweighted root-private \(K\)-leaf strip,
\[
T\asymp K^2.
\]

Thus the power-negligible quadratic regime is
\[
\boxed{
K\le q^{1/2-\eta/2}.
}
\tag{16}
\]

The only window in which the unique quadratic rank-one character can carry
a constant fraction of the signed lower is the near-square-root regime
\[
K^2\asymp q.
\]

That window is already the transition between:

- the sub-square-root joint-Parseval branch; and
- the super-square-root positive concentration branch.

So the quadratic exception does not contaminate the entire small-book
regime.

---

## 7. Weighted version

For nonnegative pair coefficients \(a_e\), define cell masses
\[
M_{\tau,H,c}
=
\sum_{e:x(e)=(\tau,H,c)}a_e,
\]
total linear mass
\[
P=\sum_ea_e,
\]
and pair-\(\ell^2\) mass
\[
Q=\sum_ea_e^2.
\]

For a fixed character,
\[
\mathcal V_\chi
\le
\frac1{q-1}
\sum_{\tau,H}M_{\tau,H}^2
\le
\frac{P^2}{q-1}.
\tag{17}
\]

The full nonprincipal lower is
\[
\mathcal V_{\rm np}
\ge
Q-\frac{P^2}{q-1}.
\tag{18}
\]

Let
\[
N_{\rm eff}=\frac{P^2}{Q}.
\]

Then one fixed bad character costs at most
\[
\boxed{
\mathcal V_\chi
\le
\frac{N_{\rm eff}}{q-1}Q.
}
\tag{19}
\]

Thus if
\[
N_{\rm eff}\le q^{1-\eta},
\]
the quadratic character is again power-negligible compared with the
\(Q\)-scale signed lower.

The correct threshold is effective pair support, not raw leaf count.

---

## 8. Consequence for strictness work

The rooted-hyperbola theorem says the quadratic character is the unique
nonprincipal character for which the local petal-petal kernel can become
exactly rank one.

This checkpoint shows:

\[
\boxed{
\text{deep sub-square-root heavy strips cannot hide their signed mass only
in that exception.}
}
\]

Therefore strictness analysis in the regime
\[
N_{\rm eff}\le q^{1-\eta}
\]
may legitimately focus on nonquadratic characters, where the rooted
hyperbola kernel is genuinely \(\chi^2\)-Paley.

This still does **not** prove a whole-book spectral saving: the synchronized
book need not lie in one rooted hyperbola cell, and a compressed Paley
operator on a small subset can still be critical-scale.

The next theorem must use the coupling of many rooted cells / both ports, or
force a rich exact carrier from failure of nonquadratic strictness.

No global STATUS.md or HANDOFF.md edit is made.
