# Spectral branch — exact CRT leaf/pair normalization: the clean two-port theta is \(Q^2\), not \(P^2\)

**Branch:** \`research/spectral-signed-positive-transfer\`  
**Status: PROVED exact normalization audit / no-hidden-homogeneity-gain theorem. The unrestricted scalar eighth remains OPEN.**

The current weighted heavy-strip Parseval checkpoint leaves one explicit
question:

> what are the actual coefficients \(w_j\), \(a_{jk}\) after the frozen CRT
> source is inserted into the genuine reciprocal-row two-port operator, and
> does the subsequent clean-theta amplification recover the positive
> \(P\)-mass lost when Parseval sees only \(Q=\sum a_e^2\)?

On the current root-private CRT carrier the answer is exact:

\[
\boxed{
\text{the clean two-port theta lives at the scale }Q^2,
\text{ not }P^2.
}
\]

Thus the two-port/common-boundary amplification does **not** repair the
positive-to-\(\ell^2\) homogeneity loss.  It preserves that loss at the
correct quadratic degree.

This is not a negative statement about the joint character/voltage
geometry.  It is a normalization theorem: after original weights,
projection order, outer records and scalar normalization are kept, there is
no hidden factor available between the positive pair source and the
two-port signed receiver.

---

## 1. Three distinct ledgers which must not be conflated

Fix one frozen single-real-pair CRT matrix and one root-private synchronized
same-\(h\) book
\[
\mathcal B=\{R_1,\ldots,R_K\}.
\]

There are three coefficient systems.

### 1.1 Frozen scalar counting source

By construction of
\`support-native-crt-single-pair-matrix.md\`, each occupied CRT cell contains
at most one selected actual unordered physical pair.

Hence the canonical zero-curl rectangle source is a **literal count**:
each surviving selected cell/leaf has counting coefficient one.

The sampling probability used to freeze the matrix is paid before the
matrix is fixed.  It is not a reciprocal-row coefficient that may later be
reused inside the operator.

### 1.2 Reciprocal-row operator mass

When the same physical leaf is inserted into the C01/C02/C04 row-normalized
carrier, its genuine unnormalized record mass is
\[
\boxed{
m_j=\frac1{N_{g(R_j)}}.
}
\tag{1}
\]

The C05 normalized scalar vertex mass is
\[
\boxed{
b_j=n^{-2}m_j.
}
\tag{2}
\]

These are the masses proved in
\`c04-two-port-scalar-weight-typing.md\`; they are not optional
renormalizations.

### 1.3 Covariance pair atom

For one endpoint-disjoint ordered leaf pair
\[
e=(j,k),\qquad j\ne k,
\]
the genuine reciprocal-row covariance coefficient is
\[
\boxed{
a_{jk}=m_jm_k.
}
\tag{3}
\]

In normalized scalar units,
\[
\boxed{
a^{\rm sc}_{jk}
=b_jb_k
=n^{-4}m_jm_k.
}
\tag{4}
\]

This is the coefficient that must be inserted into the weighted joint
Parseval theorem.

In particular, the unit coefficient of the frozen scalar count and the
coefficient \(m_jm_k\) of the row-normalized signed operator are different
objects.  Replacing one by the other without paying the conversion would
change the quantity being proved.

---

## 2. Exact \(P,Q\) for the physical pair atoms

Define
\[
W_1=\sum_jm_j,\qquad
W_2=\sum_jm_j^2,\qquad
W_4=\sum_jm_j^4.
\tag{5}
\]

For the complete ordered off-diagonal pair family,
\[
P
=\sum_{j\ne k}a_{jk}
=
\boxed{W_1^2-W_2},
\tag{6}
\]
and
\[
Q
=\sum_{j\ne k}a_{jk}^2
=
\boxed{W_2^2-W_4}.
\tag{7}
\]

These are exactly the \(P,Q\) in
\`c01-heavy-strip-weighted-joint-parseval-effective-support.md\`.

After scalar normalization,
\[
P_{\rm sc}=n^{-4}P,
\qquad
Q_{\rm sc}=n^{-8}Q.
\tag{8}
\]

No field-size factor appears in (6)--(8).

---

## 3. Dyadic root-private book

Refine the genuine row populations as in
\`integrator-crt-strip-to-clean-two-port-theta.md\`:
\[
G\le N_{g(R_j)}<2G
\qquad(j\in\mathcal B).
\tag{9}
\]

Then
\[
m_j\asymp G^{-1}.
\]

For polynomial \(K\),
\[
W_1\asymp KG^{-1},
\quad
W_2\asymp KG^{-2},
\quad
W_4\asymp KG^{-4}.
\]

Hence
\[
\boxed{
P\asymp K^2G^{-2},
}
\tag{10}
\]
and
\[
\boxed{
Q\asymp K^2G^{-4}.
}
\tag{11}
\]

Therefore
\[
\boxed{
\frac{P}{Q}\asymp G^2.
}
\tag{12}
\]

This is exactly the dyadic \(\beta^{-2}\) loss of the weighted Parseval
checkpoint with \(\beta\asymp G^{-1}\).

---

## 4. Exact weight of one two-port walk

Take three distinct book leaves
\[
(s,r,u).
\]

The C02 two-port walk centered at \(r\) has exact unnormalized weight
\[
\omega(W_r(s,u))
=
\frac1{N_r^2N_sN_u}
=
\boxed{m_r^2m_sm_u}.
\tag{13}
\]

Equivalently,
\[
\omega(W_r(s,u))
=
a_{rs}a_{ru}.
\tag{14}
\]

In normalized scalar units,
\[
\omega_{\rm sc}(W_r(s,u))
=
n^{-8}m_r^2m_sm_u.
\tag{15}
\]

Thus the walk is already quadratic in covariance pair atoms.  It is not
linear in the frozen unit-count leaf source.

---

## 5. Exact weight of one clean common-boundary theta word

Pair two distinct-center walks with the same ordered outer leaves
\[
(s,u)
\]
and centers
\[
r\ne r'.
\]

Their exact common-boundary word weight is
\[
\begin{aligned}
\omega_\theta(s,u;r,r')
&=
\omega(W_r(s,u))\omega(W_{r'}(s,u))\\
&=
m_r^2m_{r'}^2m_s^2m_u^2.
\end{aligned}
\tag{16}
\]

Equivalently,
\[
\boxed{
\omega_\theta
=
a_{rs}a_{ru}a_{r's}a_{r'u}.
}
\tag{17}
\]

Every one of the four distinct book leaves appears with exponent two.

In normalized scalar units,
\[
\boxed{
\omega_{\theta,\rm sc}
=
n^{-16}\omega_\theta.
}
\tag{18}
\]

This agrees exactly with the scalar typing theorem for a four-edge two-port
word.

---

## 6. The complete root-private theta has \(Q^2\) scale

The root-private CRT-to-theta theorem proves, after the dyadic refinement,
\[
\boxed{
\Theta_{\mathcal B}
\gg
M^{-o(1)}K^4G^{-8}.
}
\tag{19}
\]

The trivial complete-four-leaf upper gives the reverse scale:
there are \(O(K^4)\) ordered four-leaf choices and every word has weight
\(O(G^{-8})\).  Hence
\[
\boxed{
\Theta_{\mathcal B}
\ll
K^4G^{-8}.
}
\tag{20}
\]

Combining (11), (19), and (20),
\[
\boxed{
\Theta_{\mathcal B}
=
M^{o(1)}Q^2.
}
\tag{21}
\]

More explicitly, up to fixed role constants and the dyadic/subpower loss,
\[
K^4G^{-8}
=
(K^2G^{-4})^2.
\]

After restoring the C05 scalar normalization,
\[
\Theta_{\mathcal B}^{\rm sc}
=
n^{-16}\Theta_{\mathcal B},
\tag{22}
\]
while
\[
(Q_{\rm sc})^2
=
n^{-16}Q^2.
\tag{23}
\]

Therefore
\[
\boxed{
\Theta_{\mathcal B}^{\rm sc}
=
M^{o(1)}(Q_{\rm sc})^2.
}
\tag{24}
\]

The equality of homogeneity survives the full scalar normalization exactly.

---

## 7. The theta amplifier does not recover \(P\)

By (10), (19),
\[
P^2\asymp K^4G^{-4},
\]
whereas
\[
\Theta_{\mathcal B}\asymp K^4G^{-8}.
\]

Therefore
\[
\boxed{
\frac{P^2}{\Theta_{\mathcal B}}
\asymp
G^4
\asymp
\left(\frac{P}{Q}\right)^2.
}
\tag{25}
\]

So the quadratic two-port/common-boundary amplification does not turn the
weighted \(\ell^2\) mass back into the positive \(\ell^1\) mass.

It **squares the same homogeneity gap**.

This rules out the tempting normalization shortcut

\[
\text{positive pair source }P
\;\xrightarrow{\text{two-port amplification}}\;
\text{theta at }P^2
\]

on the actual reciprocal-row carrier.

The correct statement is

\[
\boxed{
\text{pair }\ell^2\text{ source }Q
\;\xrightarrow{\text{two-port amplification}}\;
\text{theta at }Q^2.
}
\tag{26}
\]

---

## 8. Why the frozen unit-count source does not contradict (26)

The canonical CRT inverse starts from unit-count rectangles.  On a
\(K\)-leaf root-private book it sees
\[
K(K-1)\asymp K^2
\]
ordered scalar pair atoms.

That unit count is what proves the existence of the large book.

But once the proof enters the row-normalized C02/C04 operator, the genuine
transition coefficient is (3), not one.  The lower must therefore be
reweighted before it can be compared with a signed Schatten/character
upper.

The frozen selection probability has already been used in deriving the
existence of the matrix from the original scalar excess.  Reusing it as an
operator coefficient would double count the sampling normalization.

Thus there is no legal path
\[
K^2\text{ unit pairs}
\longrightarrow
K^2\text{ signed reciprocal-row mass}
\]
without controlling the \(N_g\)'s.

This is exactly the positive weight-dispersion problem.

---

## 9. Consequence for joint nonprincipal Parseval

Insert the physical coefficients (3) into the exact weighted identity:
\[
\mathcal V_{\rm np}
\ge
Q-\frac{P^2}{q-1}.
\tag{27}
\]

If
\[
N_{\rm eff}=P^2/Q\le(q-1)/2,
\]
then
\[
\mathcal V_{\rm np}\ge Q/2.
\tag{28}
\]

Equation (21) shows that \(Q\) is not the wrong degree for the clean
two-port carrier: its square is exactly the positive theta scale.

What remains open is different:

> can the \(Q\)-scale nonprincipal pair variance be inserted into the
> **same synchronized two-port word operator** strongly enough to control
> the \(Q^2\)-scale theta, with a strict gain rather than merely reproducing
> its critical homogeneity?

The existing bounded target fibre by itself only meets that critical line.

---

## 10. Exact obstruction and successor

This audit eliminates two possible sources of confusion.

1. **No missing scalar factor:** the common \(n^{-16}\) scalar factor agrees
   on \(\Theta_{\mathcal B}^{\rm sc}\) and \((Q_{\rm sc})^2\).
2. **No hidden \(\ell^1\) recovery:** the theta amplifier is \(Q^2\)-scale,
   not \(P^2\)-scale.

Hence the live signed-to-positive obstruction is precisely

\[
\boxed{
\text{convert the original unit-count / positive }P\text{ excess
into target-large }Q,
}
\]
or else pay the large effective-support branch positively.

On a dyadic book this is equivalent to controlling the row-population scale
\(G\).  The spectral route alone cannot manufacture the missing \(G^2\) per
pair (or \(G^4\) after theta amplification).

The highest-value successors are therefore:

- **concentrated row-weight branch:** show the original scalar excess forces
  a dyadic book with \(G\) small enough that \(Q\) is target-large;
- **diffuse/large-\(G\) branch:** convert the large effective support into
  the already-developed synchronized exact-score / broad-shift /
  nonzero-curvature carrier;
- **strict synchronized kernel:** prove a genuinely nonseparable
  character-voltage norm saving beyond the \(Q^2\) critical line.

No additional character, projector, boundary copy or normalization factor
can solve this by itself.

The unrestricted scalar eighth remains OPEN.
