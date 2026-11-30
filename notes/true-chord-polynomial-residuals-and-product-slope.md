# True polynomial residuals and a paired product-slope projection

These three cuts use exact scalar scores of actual cubic chords.
The first and third may use models chosen after two actual
chords; the second is a square-level projection to a nonlinear
strip. They do not supply a generic predictor for the
remaining depth-one fourth moment.

Use the [native fourth-bank parameters](large-q-row-bank-fourth-benchmark.md):
\(M\asymp n^2\), \(p\asymp P=n^a,\ q\asymp Q=n^b\),
\(b=1/2+\beta\), and \(i,j\) named own \(p\)-rows.
In each actual directed bank the total chord mass is at most
\(W\ll M^\eta n^2/(P^2Q)\), and there are \(O(P^3Q)\) bank
labels. A true native chord \((x,y)\) has nonzero ordinary
length \(h=x-y\), score \(v=f(x)-f(y)\), and center \(S=x+y\),
where \(f(X)=X^3+kX\) is an integral depressed cubic.
We use a common nonzero-sign injective root piece, polynomial
heights, nonzero true scores, and actual nonnegative tuple or
edge weights at most one. Degrees and the polynomial height
exponents of any supplied models are uniformly bounded.
The formulas also handle the orientation reversal of any
slot, retaining its known ordered \(p\)-row pair. We use
subpower divisor factors throughout; all power inequalities
below are required with strict margin.

## 1. Honest moving residuals after two real chords

Expose any two of the four actual chords in the true scalar
fourth equation, possibly one in each folded square. Supply
one rational quadratic (degree at most two)
\(\psi(h)=\alpha h^2+\gamma h+\zeta\), with common
positive integer coefficient denominator \(B\), and an interval
\(I\) for the third chord's true residual \(r=v-\psi(h)\).
The model and the displaced interval may depend on the two
actual pinned chords and on the bank. If
\(\operatorname{width}(I)\ll Kpq/B\), \(K\ge1\), the
third chord has only \(O(M^\eta K)\) possibilities.

In fact \(Br\) has one fixed residue modulo \(q\), since
\(q\mid h,v\), and one modulo \(p\), since \(h,v\) have their
fixed true row residues. This CRT step does not require
\(B\) to be a \(p\)- or \(q\)-unit: apply it to
\(Br=Bv-(B\psi)(h)\) as an integer. There are \(O(K)\)
actual residue-compatible residual values in \(I\).
For any such \(r\),
\[
 h\mid B(r+\zeta),\qquad
 \frac{4v}{h}=h^2+3S^2+4k.
\]
If \(r+\zeta\ne0\), the signed divisors determine \(h\)
up to \(M^\eta\) possibilities; then \(v,S^2,x,y\) are
fixed up to finitely many signs. If \(r+\zeta=0\), use
\[
                (h-2\alpha)^2+3S^2
                        =4(\gamma-k)+4\alpha^2.
\]
After clearing denominators this is a positive definite
binary norm at a **nonzero** level in any genuine lift,
since \(S\ne0\). The ideal divisor bound in
\(\mathbb Q(\sqrt{-3})\) recovers \(h,S\) at subpower
cost. Finally the fourth chord's true scalar score is
determined by exact equality, and the genuine nonzero
binary score divisor bound completes it.

The resulting absolute true count is
\[
                       O_\eta(M^\eta K n^4/(PQ)),             \tag{1}
\]
from \(O(W^2)\) choices of the two pinned chords in every
bank. A list of \(J_0\) supplied models/windows simply
multiplies (1) by \(J_0\). Against \(B_4=n^{6+2\delta}/(P^5Q^4)\)
the ratio is at most \(M^\eta J_0 K P^4Q^3/n^{2+2\delta}\).
The proof also works for any \(K\) supplied **actual
residual values**, without an interval.

A useful degree-three forecast is
\(\psi_t(h)=f(t+h)-f(t)\) for an integral actual anchor
\(t\) among the pinned roots. Its true residual is
\[
                    v-\psi_t(h)=3h(y-t)(x+t).
\]
It has the same literal pitch \(pq\) and a divisor-size
nonzero-residual fibre. The zero residual implies a
repeated actual root \(y=t\) or \(x=-t\); both are
excluded for eight-distinct tuples on the common-sign
root piece. This special cube forecast is not a claim
for arbitrary cubics at singular exceptional conics.

## 2. Nonlinear square stripes, with a separate fixed-level cost

Write the two directed chords in one real folded square
with lengths \(h_1,h_2\), scores \(v_1,v_2\), and let
\(w=h_1+h_2,\ D=v_1+v_2\). These orientations satisfy
\(pq\mid w,D\) on the actual square after the true row
matchings. Supply a nonconstant rational polynomial
\(\phi(w)\) for a named bank before looking at either
unknown square, and mark its actual \(r=D-\phi(w)\)
in a fixed set \(I\). Suppose that set contains at most
\(L\) available literal residual values and that at any
fixed \(D\) at most \(J\) true closures \(w\) can pass the
mark. These counts are for **that** named bank; the models
and the mark may vary independently with the labels.

At a fixed \(r\) and a known first chord,
\[
       h_2\mid B(r-v_1+\phi(h_1)),
\]
where \(B\) is the common denominator of \(\phi\).
If this integer is nonzero, the divisor bound supplies
\(h_2\), then the prescribed true score recovers its endpoints.
If it is zero but the swapped analogue \(B(r-v_2+\phi(h_2))\)
is nonzero, expose the second chord instead. If both
vanish, then
\[
                  \phi(h_1+h_2)-\phi(h_1)-\phi(h_2)=r .
\]
When \(\deg \phi=d\ge2\), fixing \(h_1\ne0\) leaves a
degree-\(d-1\) polynomial in \(h_2\) with leading coefficient
\(d\,\mathrm{lc}(\phi)h_1\ne0\). Its finitely many
roots again fix the second score. For a linear \(\phi=cw+z\),
simply apply the binary difference count to \(f(X)-cX\),
without removing a genuine zero value at a nonzero gap:
the zero equation is \(x^2+xy+y^2=c-k\), a definite
norm at a nonzero level on the common-sign piece.
Thus the raw population at each \(r\) is \(O(M^\eta W)\).

At each \(D,w\) the genuine square population is
\(O(M^\eta n/P)\) by
[the exposed-corner identity](true-two-square-closure-and-slope-cuts.md#1-one-global-nonzero-closure-interval).
Consequently the actual scalar score phase of all squares
marked in this bank has squared \(L^2\) norm at most
\(O(M^\eta L J W n/P)\). Summing all labels gives
\[
                                   S\ll M^\eta L J n^3 .     \tag{2}
\]
When the two bounds vary by bank the sharper statement
is the sum of their products \(L_iJ_iW_i n/P\).
By scalar orthogonality the marked folded collision count
against the independent square is at most
\((S\,\mathcal E_4)^{1/2}\), where \(\mathcal E_4\) is the
unmarked positive fourth norm, under the same weights.
At an \(\mathcal E_4\ge B_4\) record this is relatively
power-small whenever \(\log_n(LJ)<3+2\delta-5a-4b\).

For one real displaced interval of width \(\Lambda\) for
\(r\), one may take \(L\ll1+B\Lambda/(pq)\), since
\(Br\equiv -B\phi(0)\bmod pq\). On each of a bounded number
of real branches where \(|\phi'|\ge\sigma>0\) throughout,
\(J\ll1+\Lambda/(\sigma pq)\) by monotonicity and the
true pitch \(pq\) of \(w\). For example an integer
slope \(c\ne0\) with \(\Lambda\ll |c|pq\) has \(J=O(1)\)
and the budget \(L\ll n^{1+2\delta-5a-4\beta-\xi}\).
No upper for a moving square stripe chosen after the
opposite square or after a phase follows from (2).
This is different from §1, where we pin two actual single
chords *before* the residual is applied to a third.

## 3. An actual product-slope graph of two unexposed chords

Now expose the other two actual chords of the fourth tuple,
pinning the true subtotal \(D_0\ne0\) of the two still
unknown oriented native chords. For those put
\[
 h_i=x_i-y_i,\quad P_i=x_i y_i,\quad H=h_1+h_2,\qquad
                          v_i=h_i(h_i^2+3P_i+k).
\]
Here \(P_i\) is a signed algebraic product of actual roots,
not a row modulus. Suppose the two unknown chords satisfy
the following graph condition, supplied after the two pins:
\[
                              P_1-P_2=H\Psi(H),             \tag{3}
\]
for a rational polynomial of bounded degree and polynomial
height. The value on the right is not specified before
seeing \(H\); neither unknown chord score is supplied.
If \(H=0\) then (3) and \(h_2=-h_1\) give \(D_0=0\),
so that case does not occur. Otherwise the exact identity
\[
  D_0=H\big(h_1^2-h_1h_2+h_2^2+3P_2+3h_1\Psi(H)+k\big)
\]
gives \(H\mid B D_0\), with \(B\) the common denominator
of \(\Psi\). After enumerating \(H\) from its signed divisors
write \(h=h_2,\ S=x_2+y_2,\ t=\Psi(H)\). Now
\[
      3S^2+9h^2-12(H+t)h=4(D_0/H-H^2-3Ht-k).
\]
After completing the square in \(h\) this is again a
positive definite \(\mathbb Q(\sqrt{-3})\)-norm, at a
nonzero level whenever \(S\ne0\). Thus \(h,S\), then \(P_1\)
and the two ordered chords, are determined up to \(M^\eta\)
possibilities. This uses no same-sign relation between the
two **lengths**. A list of \(J_0\) such graphs has absolute
true count \(O(M^\eta J_0 n^4/(PQ))\), with the same
threshold as (1) for \(K=1\).

The constant \(\Psi=t\) is exactly the equality
\[
                 (y_1-t)(x_1+t)=(y_2+t)(x_2-t)
\]
of the two opposite-anchor normalized chord defects.
One consequence is a marked comparison of two whole
genuine same-score squares with the same actual rational
product slope \((P_1-P_2)/H\): after exposing the first
square, use that exact value as \(t\) for the second.
This is distinct from comparing the actual ordinary--square
slope \(Q_{\rm square}/w\). At distinct ordinary \(q\)-rows
with distinct derivative classes, \(q\nmid P_1-P_2\), since
\(P_i\equiv x_i^2\pmod q\) and \(q>3\); the reduced
product-slope denominator therefore contains the full \(q\)-part
of \(H\), not one removable by normalizing the coefficients.

## 4. Actual depth-one fixture and scope

For \(p=5,q=11,k=-1529004964\) use the two ordered real
squares, in the convention \((a,b,c,d)\) with directed
chords \((a,c),(d,b)\),
\[
        (65854,65784,64853,64893),\qquad
        (42414,42179,41413,41508).
\]
All eight positive roots are distinct and lie on the
positive-score, positive-derivative tail. Own \(p\)-rows
are 4 and 3, all native and own contacts have exact depth
one, and the four native derivative classes are distinct
units. Both exact scores are \(1246579851000\), while
\(H=110,330\); the product slope of both squares is
\(190835/11\). Their resultants are \(-2497294800\)
and \(-14995055075\), and both their ordinary and square
defects differ. Thus the product-slope comparison is a
true nonempty off-diagonal cut, not a shared-slot exception.
For example the same fixture tests the two branches of
§1 with rational quadratic coefficients and exact zero
or nonzero residual. A second fixture checks genuinely
nonlinear square stripes. See the
[exact arithmetic regression](../experiments/true_chord_polynomial_residuals_checks.py).
This is finite fixed-general-cubic evidence; no pure-cube,
asymptotic extremizer, or full public predicate is asserted.

All three are bounds on **positive exact tuple counts**,
or on the positive square majorant used for them. In the
unmasked exact signed expansion each true four-native-score
tuple carries \((q)_4/q^4\le1\), so these can also be
subtracted in that exact tuple component. They do not bound
arbitrary pointwise signed weights after phase-dependent
selection, or the unmarked generic wide off-diagonal count.
