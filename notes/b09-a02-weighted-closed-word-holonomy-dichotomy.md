# B09/A02 weighted closed-word holonomy — exact double-nontrivial cycle dichotomy

**Status: PROVED exact cycle-level Fourier interface + broad-holonomy alternative. Main scalar eighth remains OPEN.**

This checkpoint starts *after* the row-normalized weighted physical-cycle
extraction on main.

Let \(\mathcal C\) be any finite family of genuine oriented closed physical
words on one good first-prime chart.  For each word \(C\), keep:

- its exact physical positive weight \(W_C\ge0\), including the original
  reciprocal-row factors;
- the actual literal B09 quotient phase \(\theta_e\in\mathbf F_p^\times\)
  on every generic edge;
- the actual oriented graph gap \(r_e\in\mathbf F_p\).

No denominator is frozen and no B09 quotient is replaced by the A02 affine
quotient.

The key observation is that graph closure kills the additive *word* phase
for **every** additive frequency, while the literal multiplicative B09
holonomy remains nontrivial.  Therefore the positive weighted cycle moment
has an exact Fourier dichotomy: it either forces a genuinely
double-nontrivial \((\xi,\chi)\) cycle trace, or it is spread over a broad
menu of literal B09 holonomies.

This is a cycle-level analogue of the positive-to-mixed effective-rank
ledger, but here the additive-zero issue disappears automatically because
one may choose \(\xi\ne0\) on an already closed physical word.

## 1. Genuine closed-word labels

For an oriented closed physical word
\[
C=(e_1,\ldots,e_\ell),
\]
let \(\varepsilon_i\in\{\pm1\}\) be the traversal signs.

The genuine graph-gap identity is
\[
\boxed{
G(C):=\sum_{i=1}^{\ell}\varepsilon_i r_{e_i}=0.
}
\tag{1}
\]

Define the **literal B09 holonomy**
\[
\boxed{
H(C):=
\prod_{i=1}^{\ell}
\theta_{e_i}^{\varepsilon_i}
\in\mathbf F_p^\times.
}
\tag{2}
\]

This is the actual quotient holonomy.  It is not the A02 quantity
\(\Delta A\Delta B/\Delta\Sigma\), and no vertex-gauge identification is
assumed.

For each \(h\in\mathbf F_p^\times\), put
\[
P_h
=
\sum_{\substack{C\in\mathcal C\\H(C)=h}}W_C,
\qquad
P=\sum_h P_h.
\tag{3}
\]

The weighted cycle extraction theorem supplies a concrete positive lower
for \(P\) when \(W_C\) is chosen as the product of the original native
record weights along \(C\).

## 2. The additive frequency is automatically nonzero-compatible

For \(\xi\in\mathbf F_p\) and a multiplicative character \(\chi\), define
the physical mixed cycle trace
\[
T_{\xi,\chi}
=
\sum_{C\in\mathcal C}
W_C\,
e_p\!\left(\xi G(C)\right)
\chi\!\left(H(C)\right).
\tag{4}
\]

By (1),
\[
\boxed{
T_{\xi,\chi}=T_\chi
:=
\sum_hP_h\chi(h)
\quad\text{for every }\xi.
}
\tag{5}
\]

In particular this equality holds for every **nonzero**
\(\xi\in\mathbf F_p^\times\).  Thus a cycle-level Mellin signal automatically
lives in the double-nontrivial spectral sector as soon as
\(\chi\ne1\); there is no need to use the additive zero frequency.

This does **not** create a new \(p^{-1}\) saving.  It only gives the correct
spectral typing.

## 3. Exact nonprincipal cycle Parseval identity

Let
\[
R_{\rm hol}
=
\frac{P^2}{\sum_hP_h^2}
\tag{6}
\]
be the effective support size of the weighted literal B09 holonomy.

Multiplicative Parseval on
\(\mathbf F_p^\times\) gives
\[
\sum_{\chi}|T_\chi|^2
=
(p-1)\sum_hP_h^2.
\tag{7}
\]
The principal character contributes
\[
|T_1|^2=P^2.
\]
Therefore
\[
\boxed{
\sum_{\chi\ne1}|T_\chi|^2
=
(p-1)\sum_hP_h^2-P^2.
}
\tag{8}
\]

Using (5), the normalized **double-nontrivial** cycle energy is exactly
\[
\begin{aligned}
\mathcal E_{\rm cyc}^{\rm mix}
&:=
\frac1{p(p-1)}
\sum_{\xi\ne0}\sum_{\chi\ne1}
|T_{\xi,\chi}|^2\\
&=
\frac1p
\sum_{\chi\ne1}|T_\chi|^2.
\end{aligned}
\]
Hence
\[
\boxed{
\mathcal E_{\rm cyc}^{\rm mix}
=
\frac{p-1}{p}
\left(
\sum_hP_h^2-\frac{P^2}{p-1}
\right).
}
\tag{9}
\]

Equivalently,
\[
\boxed{
\mathcal E_{\rm cyc}^{\rm mix}
=
\frac{p-1}{p}
P^2
\left(
\frac1{R_{\rm hol}}-\frac1{p-1}
\right).
}
\tag{10}
\]

This identity is exact.

## 4. Concentrated-holonomy branch

If
\[
R_{\rm hol}\le\frac{p-1}{2},
\]
then
\[
\frac1{R_{\rm hol}}-\frac1{p-1}
\ge
\frac1{2R_{\rm hol}}.
\]
Thus
\[
\boxed{
\mathcal E_{\rm cyc}^{\rm mix}
\ge
\frac{p-1}{2p}
\frac{P^2}{R_{\rm hol}}.
}
\tag{11}
\]

Consequently some genuine nonprincipal character satisfies
\[
\boxed{
|T_\chi|
\ge
\frac{P}{\sqrt{2R_{\rm hol}}}.
}
\tag{12}
\]
The same \(T_\chi\) occurs at every nonzero additive frequency \(\xi\).

This is a true signed lower on the literal B09 holonomy of the actual
closed-word source.

## 5. Broad-holonomy alternative

Fix
\[
1\le L\le\frac{p-1}{8}.
\]
If
\[
\mathcal E_{\rm cyc}^{\rm mix}
<
\frac{P^2}{8L},
\tag{13}
\]
then (10) implies
\[
\frac1{R_{\rm hol}}
<
\frac{p}{8L(p-1)}
+
\frac1{p-1}.
\]
Since \(L\le(p-1)/8\),
\[
\frac1{p-1}\le\frac1{8L},
\qquad
\frac{p}{p-1}<2,
\]
so
\[
\frac1{R_{\rm hol}}<\frac{3}{8L}.
\]
Therefore
\[
\boxed{
R_{\rm hol}>\frac{8L}{3}>2L.
}
\tag{14}
\]

So the exact dichotomy is:

\[
\boxed{
\mathcal E_{\rm cyc}^{\rm mix}\ge\frac{P^2}{8L}
\quad\text{or}\quad
R_{\rm hol}>2L.
}
\tag{15}
\]

The second branch is not an undifferentiated failure.  It says that the
**actual moving-denominator B09 quotient holonomy** is genuinely broad on
the weighted closed physical words.

## 6. Insert the current weighted cycle lower

The current row-normalized cycle extraction gives, for a fixed bounded
\(2k\),
\[
P
=
\sum_{C\in\mathcal C_{2k}}
\prod_{e\in C}\frac1{N_{g(e)}}
\ge
M^{-o(1)}
\left(\frac{A_t}{n}\right)^{2k}.
\tag{16}
\]

Therefore, for every
\[
1\le L\le(p-1)/8,
\]
either
\[
\boxed{
\mathcal E_{\rm cyc}^{\rm mix}
\ge
M^{-o(1)}
\frac1{8L}
\left(\frac{A_t}{n}\right)^{4k},
}
\tag{17}
\]
or
\[
\boxed{
R_{\rm hol}>2L.
}
\tag{18}
\]

All factors in (16)--(18) use the native reciprocal row weights.  If the
global \(n^{-2}\) decorated-record normalization is attached edgewise, it is
inserted exactly once in each \(W_C\).

## 7. Sharpness: positive cycle mass alone cannot force a nonprincipal trace

Take any positive \(P\) and distribute it uniformly over all
\(p-1\) possible holonomies:
\[
P_h=\frac{P}{p-1}.
\]
Then
\[
R_{\rm hol}=p-1
\]
and every nonprincipal character trace vanishes:
\[
T_\chi=0
\qquad(\chi\ne1).
\]
Hence
\[
\mathcal E_{\rm cyc}^{\rm mix}=0.
\tag{19}
\]

Thus no argument using only the positive weighted cycle moment \(P\) can
force a nonprincipal B09 cycle signal.  Some control of the literal holonomy
distribution, or a separate signed lower already carrying \(\chi\), is
essential.

This is a sharp failure route, not a weakness of Cauchy.

## 8. Relation to the \(5/p\) one-port theorem

The unrestricted-target-row B09 theorem gives an \(L^2\) analysis estimate
after retaining one distinguished source chord:
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{5M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|^2.
\tag{20}
\]

Equation (9) is a **cycle-trace lower**, while (20) is a **one-port
square-function upper**.  They are not yet the same moment.

A legal final composition must represent the trace \(T_{\xi,\chi}\) with
the different edges of the same word kept as separate operator factors.
Collapsing the remaining edges into a target-dependent coefficient returns
the already-proved private-cycle projector no-go.

So this checkpoint does not claim scalar closure.  It identifies the exact
new scalar quantity which must be bounded in the concentrated branch:
the character-retained closed-word trace
\[
T_{\xi,\chi},
\]
and the exact arithmetic successor in the complementary branch:
broad support of the literal B09 holonomy \(H(C)\).

## 9. Next operator target

There are now only two honest successors from the weighted cycle source.

### Spectral branch

Prove a cycle-level Schatten/trace bound for
\[
T_{\xi,\chi}
\]
using the existing literal B09 mixed kernel, without collapsing the
nondistinguished edges into a target-dependent coefficient.

### Broad-holonomy branch

Exploit
\[
R_{\rm hol}\gg L
\]
as a genuine physical inverse statement.  Since the natural A02
reciprocal-\(\Delta\Sigma\) quotient is **not** gauge-equivalent to the
literal B09 holonomy, this branch must be attacked using the actual B09
rational function or an exact bounded-degree carrier forced by its broad
values.

No additional denominator freezing or self-quotient Mellin expansion is
legitimate.
