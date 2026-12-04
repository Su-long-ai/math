# Fixed-outer heavy derivative: generic source-chord fibres are finite

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved generic 2-to-2 rank for the actual one-port derivative map at a fixed outer pair.  Therefore a polynomial same-\(b\) center concentration on one fixed outer pair is forced onto a bounded-degree source-chord Jacobian critical locus modulo \(q\).  Scalar eighth remains OPEN on exactification/payment of that critical locus and on the broad-\(b\) branch.

This sharpens the concentrated side of
\`five-root-high-center-derivative-color-dichotomy.md\`.

The important dimensional correction is that after the outer pair and the
finite physical role are fixed, the derivative colour does **not** depend
on a five-dimensional pair of outer records.  The active variable is one
physical source chord of the center.

## 1. Fix the actual target chords

Fix one high-load ordered outer pair
\[
(R,S)
\]
and one one-port role.

The deterministic role selector uses only finitely many positive-negative
chords from each outer record.  Refine the center set by those finite role
choices.  On one constant-fraction class the two target chords are literal
fixed physical chords
\[
d_1=(a_1,v_1),
\qquad
d_2=(a_2,v_2).
\tag{1}
\]

The center contributes one fixed-port source chord
\[
c=(x,y).
\tag{2}
\]

All roots in (1) are now constants while \(x,y\) vary with the center.

## 2. Literal one-port functions

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X.
\]

For a source chord
\[
c=(x,y),
\qquad
j=x-y,
\qquad
g=P_\kappa(x)-P_\kappa(y),
\]
and one target chord
\[
d=(a,v),
\qquad
r=a-v,
\qquad
h=P_\kappa(a)-P_\kappa(v),
\]
the genuine B04 voltage coordinate is
\[
\boxed{
\zeta(c,d)
=
\frac{r(g-h)}{j-r}.
}
\tag{3}
\]

The actual one-character B09 quotient coordinate is
\[
\boxed{
\nu(c,d)
=
\frac{
\bigl(P_\kappa(a)-P_\kappa(x)\bigr)
\bigl(j^2Q_\kappa(a,v)-g(a-v)\bigr)
}{
gj\bigl((a-x)Q_\kappa(v,y)-(v-y)Q_\kappa(a,x)\bigr)
},
}
\tag{4}
\]
where
\[
Q_\kappa(u,w)=u^2+uw+w^2+\kappa.
\]

These are exactly the formulas used in the integrated physical port-curve
theorem.

For the fixed target pair (1), define the physical derivative map
\[
\boxed{
\mathcal D_{d_1,d_2}(x,y)
=
\left(
\zeta(c,d_2)-\zeta(c,d_1),
\frac{\nu(c,d_2)}{\nu(c,d_1)}
\right).
}
\tag{5}
\]

Up to the fixed orientation/inversion convention, (5) is precisely the
heavy one-port derivative colour
\[
b_e(R,S).
\]

## 3. Useful gap-sum coordinates

Put
\[
j=x-y,
\qquad
s=x+y.
\]
Then
\[
Q_\kappa(x,y)
=
\frac{3s^2+j^2}{4}+\kappa
\tag{6}
\]
and
\[
g=jQ_\kappa(x,y).
\]

For target gap \(r_i=a_i-v_i\) and divided difference
\[
q_i=Q_\kappa(a_i,v_i),
\]
equation (3) becomes
\[
\zeta_i
=
r_i\,
\frac{
jQ_\kappa(x,y)-r_iq_i
}{
j-r_i}.
\tag{7}
\]

Hence
\[
\boxed{
\zeta_2-\zeta_1
=
\frac{j^2(r_2-r_1)}
{(j-r_1)(j-r_2)}
Q_\kappa(x,y)
+\text{a rational function of }j
}
\tag{8}
\]
when \(r_1\ne r_2\).

Thus, away from the finite denominator charts, fixing the additive
derivative determines
\[
s^2
\]
rationally from the one remaining parameter \(j\).

If
\[
r_1=r_2=r
\]
but the two target scores are distinct, the source-dependent term cancels
and
\[
\boxed{
\zeta_2-\zeta_1
=
\frac{
r^2(q_1-q_2)
}{
j-r},
}
\tag{9}
\]
so the additive derivative directly determines \(j\).

This already shows why the fixed-outer problem is much more rigid than the
fixed-center heavy-fibre problem.

## 4. Generic Jacobian has full rank two

Let
\[
B_{\rm add}
=
\zeta(c,d_2)-\zeta(c,d_1),
\qquad
B_{\rm mult}
=
\nu(c,d_2)/\nu(c,d_1).
\]
Define
\[
\boxed{
\mathfrak J_{\rm src}
=
\det
\frac{
\partial(B_{\rm add},B_{\rm mult})
}{
\partial(x,y)
}.
}
\tag{10}
\]

After clearing the fixed denominators this is a bounded-degree polynomial
in
\[
x,y,a_1,v_1,a_2,v_2,\kappa.
\]

The universal numerator is not the zero polynomial for **any fixed rational
\(\kappa\)**.

A single fixed target pair suffices to certify this.  Take
\[
d_1=(11,7),
\qquad
d_2=(13,9).
\tag{11}
\]
Both target gaps are \(4\), so (9) is especially transparent.

At
\[
(x,y)=(5,2)
\]
exact differentiation gives
\[
\mathfrak J_{\rm src}
=
\frac{
320\,N_1(\kappa)
}{
3(\kappa-989)^2(\kappa-585)^2(\kappa+201)^2
},
\tag{12}
\]
where
\[
\begin{aligned}
N_1(T)
={}&
T^6-2710T^5+2037739T^4-5089188T^3\\
&-460827154953T^2
+101857451044410T\\
&+9576424194827805.
\end{aligned}
\tag{13}
\]

At
\[
(x,y)=(4,1)
\]
one obtains
\[
\mathfrak J_{\rm src}
=
\frac{
3840\,N_2(\kappa)
}{
49(\kappa-1077)^2(\kappa-657)^2(\kappa+181)^2
},
\tag{14}
\]
where
\[
\begin{aligned}
N_2(T)
={}&
T^6-3083T^5+2756523T^4-290634786T^3\\
&-582082573761T^2
+174777412179213T\\
&+8647117625758005.
\end{aligned}
\tag{15}
\]

Exact Euclidean division gives
\[
\boxed{
\gcd_{\mathbf Q[T]}(N_1,N_2)=1.
}
\tag{16}
\]

The two denominator root sets are disjoint.  Moreover
\[
\begin{array}{c|r}
r&N_2(r)\\ \hline
989&-13107595999329216\\
585&5193488330357760\\
-201&-42063005804573376
\end{array}
\tag{17}
\]
and
\[
\begin{array}{c|r}
r&N_1(r)\\ \hline
1077&-46233763589173248\\
657&4497722509197312\\
-181&-21178066495173120.
\end{array}
\tag{18}
\]

Therefore for every rational \(\kappa_0\), at least one of the two exact
specializations (12), (14) is live and nonzero.

Hence:
\[
\boxed{
\mathfrak J_{{\rm src},\kappa}
\not\equiv0
}
\tag{19}
\]
for every fixed integral/depressed cubic.

After excluding the fixed finite set of coefficient/resultant primes, the
same universal nonidentity survives reduction to the live root-scale
\(q\)-bank.

## 5. Generic fixed-colour source-chord fibre is finite

For fixed target chords \(d_1,d_2\), outside

* the standard denominator/zero-phase charts;
* the target-data specialization where the universal Jacobian degenerates;
* the source critical curve
  \[
  \mathfrak J_{\rm src}=0,
  \]

the map (5) has rank two.

Since the source-chord space has dimension two, it is generically finite.
Clearing denominators and applying Bézout gives
\[
\boxed{
\#\{
(x,y):
\mathcal D_{d_1,d_2}(x,y)=b,\ 
\mathfrak J_{\rm src}\ne0
\}
=
O_P(1)
}
\tag{20}
\]
over the algebraic closure of the residue field, for every fixed regular
value \(b\).

The constant is absolute for the fixed cubic degree.

## 6. Lift from one source chord to one physical center

On the synchronized root-private support, roots are globally q-injective.
Thus one residue source chord from (20) lifts to at most one actual retained
ordered root pair.

Fix such a source chord
\[
c=(x,y_i)
\]
inside a center record
\[
e=(x,x_2;\,y_i,y_j)
\]
at the fixed exact nonzero strip level \(h\).

The remaining companion pair satisfies
\[
\boxed{
P(x_2)-P(y_j)
=
h-P(x)+P(y_i).
}
\tag{21}
\]

The right side cannot be zero on the four-distinct monotone live tail:
otherwise
\[
x_2=y_j.
\]

Therefore the binary cubic-difference divisor theorem gives only
\[
M^{o(1)}
\]
possible companion pairs.

Consequently:
\[
\boxed{
\text{one regular derivative colour }b
+\text{ fixed outer target chords}
\Longrightarrow
M^{o(1)}
\text{ physical centers}.
}
\tag{22}
\]

## 7. Polynomial same-b concentration is forced onto a modular critical locus

Return to one high-load outer pair \((R,S)\).

After finite role refinement, assume the target chords \(d_1,d_2\) are
fixed.

If one derivative colour
\[
b_*
\]
is carried by polynomially many distinct centers, equation (22) shows that
all but a subpower number of those centers must have source chords on
\[
\boxed{
\mathfrak J_{\rm src}(x,y;d_1,d_2,\kappa)
\equiv0\pmod q
}
\tag{23}
\]
or on one of the standard denominator / target-specialization exceptional
charts.

Thus the concentrated side of the high-center colour dichotomy may be
strengthened to:
\[
\boxed{
\text{same-b concentration}
\Longrightarrow
\text{bounded-degree source-chord critical carrier mod }q.
}
\tag{24}
\]

This is independent of the two-center eight-divisor route.  Both structures
are simultaneously available on the concentrated branch.

## 8. Why (23) is not yet an exact carrier

Equation (23) is a congruence at the native second prime.

It is **not** legitimate to replace it by
\[
\mathfrak J_{\rm src}=0
\]
over the integers.

The polynomial has bounded degree but polynomial-height values, while
\[
q\asymp M^{1/2}.
\]
One q-divisibility is below the characteristic-zero lifting threshold.

Therefore the existing terminal-curve theorem cannot yet be invoked solely
from (23).

The correct next uses are:

1. combine (23) with an independently supplied physical modulus on the same
   center chord;
2. prove a direct finite-field/CRT incidence upper for physical source
   chords on the q-critical curve;
3. intersect (23) with the two-center eight-divisor private-prime normal
   form;
4. classify a positive-dimensional fibre of (5) explicitly and test whether
   its defining target condition is an already-paid exact carrier.

## 9. Updated high-center concentrated frontier

The concentrated branch now carries **two simultaneous rigidities**:

\[
\boxed{
\begin{array}{l}
\text{(i) two-center same-}(d_*,b_*)\text{ heavy fibres}\\
\qquad\Longrightarrow
\text{eight-divisor private-prime arithmetic};\\[1mm]
\text{(ii) many centers on one fixed outer pair with the same }b_*\\
\qquad\Longrightarrow
\mathfrak J_{\rm src}=0\pmod q
\text{ on their source chords}.
\end{array}
}
\tag{25}
\]

A future exactification theorem may use both constraints jointly.

The broad-\(b\) fixed-outer branch remains a genuine derivative-dispersion
residual rather than a fibre-multiplicity problem.
