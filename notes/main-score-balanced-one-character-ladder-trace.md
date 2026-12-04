# Score-balanced one-character ladder trace reaches the two-character \(n^6\) scale

**Status: PROVED exact pair-Hilbert placement and weighted \(n^{6+o(1)}\) upper. The remaining problem is the centered positive-to-balanced-trace lower/placement. Scalar eighth remains OPEN.**

The general physical one-character B09 theorem proves

\[
\frac1{p-1}\sum_\chi \|M_\chi\|_{S_4}^4
\ll
\alpha^4 n^7
\]

for an arbitrary physical chord mask with

\[
M_\chi(c,d)
=
A_{cd}\chi(\theta(c,d)),
\qquad
|A_{cd}|\le\alpha.
\]

Its single missing power comes from the source-pair population.

The current long-necklace carrier is not an arbitrary B09 rectangle.  Every
genuine parallel ladder

\[
a\to b\to b'\to a'\to a
\]

satisfies the exact score anti-diagonal

\[
\boxed{
d(a)+d(b')
=
d(b)+d(a').
}
\tag{1}
\]

This note shows that (1) supplies **exactly the missing source-pair power** on
the upper side.

The correct placement is not an edge Fourier projector.  It is the common
exact score-sum Hilbert coordinate of the two source chords and the two
target chords in the tensor-square / \(S_4\) expansion.

After retaining this coordinate, the character-averaged one-character
holonomy form has only

\[
\boxed{
M^{o(1)}n^6
}
\]

physical rectangles.

Hence at the genuine atom scale \(\alpha\le n^{-2+o(1)}\),

\[
\boxed{
\text{balanced one-character trace}
\ll
n^{-2+o(1)}.
}
\]

This is the same exponent as the old independent-two-character target.

No second character has been manufactured.  The extra power is supplied by
the exact characteristic-zero score parallelogram already present on every
parallel ladder.

The live obstruction is now one-sided:

> route a polynomial fraction of the **centered** hard-level / positive
> ladder source into this score-balanced one-character trace without
> reintroducing the principal rank-one scalar mode.

---

## 1. Physical one-character rectangle

Let \(\mathcal C\) be any retained physical chord set,

\[
|\mathcal C|\le n^2.
\]

For a chord

\[
c=(x,y)
\]

write its exact cubic difference score

\[
d(c)=P(x)-P(y).
\]

On the cleaned B09 chart define

\[
M_\chi(c,d)
=
A_{cd}\chi(\theta(c,d)),
\qquad
|A_{cd}|\le\alpha.
\tag{2}
\]

The ordinary Schatten-fourth expansion is

\[
\begin{aligned}
\|M_\chi\|_{S_4}^4
=
\sum_{c_1,c_2,d_1,d_2}
&A_{c_1d_1}
\overline{A_{c_2d_1}}
A_{c_2d_2}
\overline{A_{c_1d_2}}
\\
&\times
\chi\!\left(
\frac{
\theta(c_1,d_1)\theta(c_2,d_2)
}{
\theta(c_2,d_1)\theta(c_1,d_2)
}
\right).
\end{aligned}
\tag{3}
\]

For the ladder identification use

\[
\boxed{
c_1=a,\qquad
c_2=b',\qquad
d_1=b,\qquad
d_2=a'.
}
\tag{4}
\]

Then the character in (3) is exactly

\[
\chi(\mathcal H_{\rm B09}),
\]

where

\[
\mathcal H_{\rm B09}
=
\frac{\theta(a,b)\theta(b',a')}
{\theta(b',b)\theta(a,a')}.
\tag{5}
\]

Thus the literal ladder holonomy is already the ordinary physical
single-character \(S_4\) holonomy under the checkerboard ordering (4).

---

## 2. The exact score anti-diagonal is a pair-space Hilbert coordinate

Every genuine parallel ladder has

\[
d(a)=s,
\qquad
d(b)=s+D,
\]

\[
d(a')=s+\Delta,
\qquad
d(b')=s+D+\Delta.
\]

Therefore

\[
d(a)+d(b')
=
2s+D+\Delta
=
d(b)+d(a').
\tag{6}
\]

Under (4), this is

\[
\boxed{
d(c_1)+d(c_2)
=
d(d_1)+d(d_2).
}
\tag{7}
\]

Let

\[
\mathcal H_{\rm score}
=
\ell^2(\mathbf Z)
\]

with standard basis \(e_q\).

Then exactly

\[
\boxed{
1_{\{d(c_1)+d(c_2)=d(d_1)+d(d_2)\}}
=
\left\langle
e_{d(c_1)+d(c_2)},
e_{d(d_1)+d(d_2)}
\right\rangle_{\mathcal H_{\rm score}}.
}
\tag{8}
\]

This is the lawful operator placement.

The exact score sum is attached to a **pair state**:

- source pair \((c_1,c_2)\);
- target pair \((d_1,d_2)\).

It is not attached independently to the four edges of \(M_\chi\).

Therefore (8) does not suffer the usual vertex-gauge cancellation which
kills an edgewise phase

\[
e(\beta[d(c)-d(d)]).
\]

No Fourier normalization is introduced at all.

---

## 3. Define the score-balanced one-character trace form

Put

\[
\boxed{
\begin{aligned}
\mathfrak T_{\rm bal}
:=
\frac1{p-1}
\sum_\chi
\sum_{\substack{
c_1,c_2,d_1,d_2\in\mathcal C\\
d(c_1)+d(c_2)=d(d_1)+d(d_2)
}}
&A_{c_1d_1}
\overline{A_{c_2d_1}}
A_{c_2d_2}
\overline{A_{c_1d_2}}
\\
&\times
\chi\!\left(
\frac{
\theta(c_1,d_1)\theta(c_2,d_2)
}{
\theta(c_2,d_1)\theta(c_1,d_2)
}
\right).
\end{aligned}
}
\tag{9}
\]

Multiplicative-character orthogonality gives

\[
\mathfrak T_{\rm bal}
=
\sum_{\substack{
\text{score-balanced physical rectangles}\\
\mathcal H_{\rm B09}=1
}}
A_{c_1d_1}
\overline{A_{c_2d_1}}
A_{c_2d_2}
\overline{A_{c_1d_2}}.
\tag{10}
\]

Hence

\[
|\mathfrak T_{\rm bal}|
\le
\alpha^4
\#\{
\text{score-balanced physical rectangles}
\}.
\tag{11}
\]

The holonomy equation may only decrease the support count, so the score
anti-diagonal alone is enough for the desired upper.

---

## 4. One exact nonzero cubic-difference row has subpower size

For a fixed nonzero integer \(h\), the physical chord equation is

\[
P(x)-P(y)=h.
\tag{12}
\]

After the standard integral depression,

\[
P_\kappa(X)-P_\kappa(Y)
=
(X-Y)(X^2+XY+Y^2+\kappa).
\tag{13}
\]

The nonzero divisor \(X-Y\) divides the fixed polynomial-height integer
\(h\).  For each divisor choice, the remaining quadratic equation has
boundedly many solutions.

Thus the repository's standard binary cubic-difference bound gives

\[
\boxed{
r_-(h)
:=
\#\{(x,y)\in A^2:P(x)-P(y)=h\}
\le
M^{o(1)}
\qquad(h\ne0).
}
\tag{14}
\]

On the one-sign injective / distinct-root live chart, the zero row contributes
nothing:

\[
P(x)=P(y)
\Longrightarrow
x=y,
\]

which is excluded.

Therefore uniformly on the physical live chord set,

\[
\boxed{
\sup_h r_-(h)\le M^{o(1)}.
}
\tag{15}
\]

Any role, root-private, B09-unit or exact-level restriction only thins this
row.

---

## 5. Score-balanced rectangle count is \(M^{o(1)}n^6\)

Choose freely

\[
c_1,\quad c_2,\quad d_1.
\]

There are at most

\[
|\mathcal C|^3
\le
n^6
\tag{16}
\]

ordered choices.

Equation (7) prescribes the exact score of the fourth chord:

\[
\boxed{
d(d_2)
=
d(c_1)+d(c_2)-d(d_1).
}
\tag{17}
\]

By (15), there are at most

\[
M^{o(1)}
\]

physical choices for \(d_2\).

Hence

\[
\boxed{
\#\{
(c_1,c_2,d_1,d_2)\in\mathcal C^4:
d(c_1)+d(c_2)=d(d_1)+d(d_2)
\}
\le
M^{o(1)}n^6.
}
\tag{18}
\]

Combining (11) and (18),

\[
\boxed{
|\mathfrak T_{\rm bal}|
\le
M^{o(1)}\alpha^4 n^6.
}
\tag{19}
\]

This is valid for arbitrary complex edge coefficients satisfying only the
displayed \(\ell^\infty\) bound.

---

## 6. Genuine atom normalization

On the physical B09/A01 atom scale,

\[
\alpha
\le
n^{-2+o(1)}
\]

after the standard dyadic row-weight decomposition.

Then (19) gives

\[
\boxed{
|\mathfrak T_{\rm bal}|
\le
n^{-2+o(1)}.
}
\tag{20}
\]

The general one-character theorem without the score anti-diagonal gives only

\[
n^{-1+o(1)}.
\]

Thus the exact ladder score relation supplies precisely the remaining one
power:

\[
\boxed{
n^{-1}
\times
n^{-1}
=
n^{-2}
}
\]

without introducing a second character.

---

## 7. Why this is not the forbidden edgewise score Fourier trick

If one multiplies every edge by

\[
e(\beta[d(c)-d(d)]),
\]

the four phases in (3) cancel identically.  That is a diagonal vertex gauge
and produces no information.

Equation (8) is different.

It compares the **sum of two source vertex scores** with the **sum of two
target vertex scores** after the tensor-square / rectangle has already been
formed.

Equivalently, the exact score is a shared Hilbert coordinate on the pair
spaces.

This is the same operator principle used in the Hilbert-valued PGL2/Ceva
placement on the private \(C_4\) branch: a real exact score tuple shared by
both sides may be tensored as an identity coordinate without being counted
as a new spectral projector.

So (19) preserves the correct projection order.

---

## 8. Exact relation to B09 checkpoint 11

B09 checkpoint 11 discovers, on the same eight physical roots, the alternate
pairing

\[
\widehat U_0,\widehat V_0,\widehat U_1,\widehat V_1
\]

with exact pair-sum anti-diagonal

\[
T(\widehat U_0)+T(\widehat U_1)
=
T(\widehat V_0)+T(\widehat V_1).
\tag{21}
\]

For the checkerboard ladder identification (4), equation (7) is the
corresponding chord-difference anti-diagonal.

Both statements express the same structural fact:

> the four-state B09 covariance atom carries one exact characteristic-zero
> rank-one balance in addition to its one-character nonlinear phase.

Checkpoint 11 uses (21) to recover a prime-colored one-anchor estimate.
The present theorem uses (7) directly at tensor-square level.

No prime attachment is required for the support bound (18).

---

## 9. What this closes on the upper side

The latest main frontier asks for a centered aggregate two-position /
multi-edge contraction.

For the **nonprincipal B09 one-character component on genuine parallel
ladders**, the upper-side source-pair loss is no longer mysterious.

Once the physical signed object has been placed in the balanced trace (9),

\[
\boxed{
\text{one-character B09 holonomy}
+
\text{exact score anti-diagonal}
\Longrightarrow
n^{-2+o(1)}
}
\tag{22}
\]

at the normalized atom scale.

Thus another target-fibre theorem, another raw-label Fourier variable, or a
second independent Mellin character is unnecessary on this carrier.

---

## 9.1 Pointwise character and centered-\(\mu\) strengthening

The support proof of (19) did not use character orthogonality except to
interpret the surviving principal-holonomy subset.

In fact it gives a stronger pointwise statement.

For every fixed multiplicative character \(\chi\), define

\[
\mathfrak T_{\rm bal}(\chi)
\]

by the same score-balanced rectangle sum as (9), without averaging in
\(\chi\).

Every B09 factor has unit modulus. Therefore exactly the same support count
gives

\[
\boxed{
|\mathfrak T_{\rm bal}(\chi)|
\le
M^{o(1)}\alpha^4n^6
\qquad
\text{for every fixed }\chi.
}
\tag{22a}
\]

In particular this includes the principal character \(\chi=1\).

So the aggregate principal-B09 population on the score-balanced ladder
carrier is already at the same \(n^6\) support scale.  The pointwise
counterexample showing that individual holes do not forbid
\(\mathcal H_{\rm B09}=1\) does not obstruct this aggregate upper.

### Arbitrary centered scalar factors

Now let \((\Omega,\mu)\) be any probability space.  For each physical edge
or ladder role allow a scalar multiplier

\[
c_e(\omega)
\]

with

\[
|c_e(\omega)|\le B
\]

pointwise.

Replace the four edge coefficients in the score-balanced rectangle by

\[
A_e\,c_e(\omega).
\]

For every fixed \(\omega\) and fixed \(\chi\), the same proof gives

\[
\boxed{
|\mathfrak T_{\rm bal}(\chi;\omega)|
\le
B^4M^{o(1)}\alpha^4n^6.
}
\tag{22b}
\]

Integrating,

\[
\boxed{
\int_\Omega
|\mathfrak T_{\rm bal}(\chi;\omega)|
\,d\mu(\omega)
\le
B^4M^{o(1)}\alpha^4n^6.
}
\tag{22c}
\]

Apply this to the canonical hard-level probability space

\[
d\mu(\alpha)
=
\frac{|S(\alpha)|^4}{R_0}\,d\alpha
\]

and the centered phases

\[
\psi_t(\alpha)
=
e(-\alpha t)-m_t.
\]

Since

\[
|\psi_t(\alpha)|\le2,
\]

any correctly placed product of a bounded number of these centered factors
inside the genuine score-balanced ladder trace keeps the same exponent:

\[
\boxed{
\text{centered }\mu\text{-decorated balanced B09 upper}
\ll
M^{o(1)}\alpha^4n^6.
}
\tag{22d}
\]

Thus the centered hard-level normalization and the score-balanced
one-character **upper** do not have a commutator problem.

The only unresolved issue is whether the original positive startup source
can be decomposed, at the Hilbert/operator stage, into

1. a separately paid principal scalar part; and
2. a centered part whose actual physical coefficients enter the balanced
   rectangle form.

Once that placement is supplied, the upper is already target-scale
pointwise in the scalar frequency and pointwise in the B09 character.

---

## 10. Exact remaining gap

The positive long-necklace source is not already the signed form (9).

Current main has correctly isolated the centered scalar variable

\[
\psi_t(\alpha)
=
e(-\alpha t)-m_t
\]

under the switch probability measure

\[
d\mu(\alpha)=\frac{|S(\alpha)|^4}{R_0}\,d\alpha.
\]

The principal hard-level component has to be separately paid before this
subtraction is legal.

Therefore the live theorem is now:

\[
\boxed{
\text{centered hard-level / switch covariance}
\Longrightarrow
\text{score-balanced one-character ladder trace}
}
\tag{23}
\]

with

- original physical weights;
- actual parallel chains;
- both inherited holes;
- exact score-sum Hilbert coordinate;
- literal B09 holonomy;

all retained before any absolute value.

If this placement is achieved with only \(M^{o(1)}\) loss, (20) supplies the
missing one-power upper.

---

## 11. Verdict

**PROVED**

\[
\boxed{
|\mathfrak T_{\rm bal}|
\le
M^{o(1)}\alpha^4n^6.
}
\]

At physical atom scale:

\[
\boxed{
|\mathfrak T_{\rm bal}|
\le
n^{-2+o(1)}.
}
\]

The gain comes from a real exact score anti-diagonal on the tensor-square
pair state, not from a synthetic second character.

**OPEN**

- the centered positive-to-balanced-trace placement (23);
- payment of the principal scalar/B09 components on the same decomposition;
- unrestricted scalar eighth closure.

The one-character **upper** on the genuine ladder carrier is now at the
target two-character scale.  The remaining obstruction is entirely the
lower/placement side.
