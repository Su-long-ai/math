# Actual length diversity on the closed CRT path branch

The [mixed path inverse](target-scale-mixed-crt-path.md) can
have a closed \(q\)-contact, giving a genuine rectangle in
the common simple \(p\times q\) grid. This gives an upper
for the closed part when the true chord lengths along each
fixed pair of \(p\)-rows do not diversify too much. It also
records the different normalization when an independent or
coherent small outer stride is retained. There is no
unconditional upper here for an arbitrary length profile.

Let \(Z\subseteq A\) be the actual product-injective set
for the indicated labels; \(P\) is the fixed cubic. For a
fixed ordered pair of distinct \(p\)-rows \(r,r'\), let
\(G_{rr'}(\alpha)\) sum the actual chord phases
\(e(\alpha(P(x)-P(x')))\) with \(x\) in row \(r\), \(x'\)
in row \(r'\), and \(x\equiv x'\pmod q\).
In the coherent-\(m\) case require also
\(x\equiv x'\pmod m\). The latter convention uses the
**actual** crossed \(m\)-contact on both sides, so assumes
pure cubes and an inert squarefree product as in the
[coherent note](coherent-third-modulus-crt-path.md).

Write \(N_{rr',h}\) for this bank's population at true
signed ordinary length \(h=x-x'\ne0\), and
\(N_{rr'}=\sum_h N_{rr',h}\). Define
\[
    V_{rr'}=
       \frac{(\sum_h\sqrt{N_{rr',h}})^2}{N_{rr'}}
    \quad\text{if }N_{rr'}>0,
    \qquad V_{rr'}=0\text{ otherwise}.
\]
Thus \(V_{rr'}\) is at most the number of actual occupied
lengths. It is a diversity of the genuine lengths, not
of their reductions modulo \(p,q\) or \(m\). Let
\[
      L_{p,q}=\frac{\sum_{r,r'} N_{rr'} V_{rr'}}
                       {\sum_{r,r'}N_{rr'}}
\]
with zero for the empty bank; denote the analogous quantity
by \(L_{p,q,m}\) when a coherent \(m\) is present. One can
replace \(V_{rr'}\) everywhere below by the smaller
\(\min(V_{rr'},\sqrt{N_{rr'}})\).

## 1. Fixed configuration upper on the closed polynomial

For a fixed \(h\), the actual chord value is the quadratic
\(Q_h(y)=P(y+h)-P(y)\) in its base \(y=x'\), with nonzero
quadratic coefficient. The difference of two such values
factors by \(y-y'\), and after this nonzero divisor is
specified, the other linear factor determines the bases.
Nonzero difference representations are thus divisor-scale.
A zero score difference has \(O(N_{rr',h})\) representations
because a quadratic has at most two actual preimages of a
score. Consequently the scalar fourth mean of the fixed
length bank is at most \(O(M^\eta N_{rr',h}^2)\).
Minkowski gives
\[
           \|G_{rr'}\|_4^2
                    \ll M^\eta N_{rr'} V_{rr'} .         \tag{1}
\]
The optional minimum follows from the elementary fourth
mean bound \(O(M^\eta N_{rr'}^3)\) for any actual nonzero
chord bank, using the nonzero single-score divisor cap.

Let \(S_{p,q}(d)\) (or \(S_{p,q,m}(d)\)) count the closed
inner paths at exact nonzero score \(d\), with any actual
additional deletions. For each row pair the polynomial
\(|G_{rr'}|^2\) takes the exact difference of the two
\(q\)-chord scores in two columns. If the columns coincide,
product injectivity makes them the same actual chord, at
zero difference. If they differ, these are precisely the
four roots of the genuine square in the indicated order.
Thus on nonzero coefficients the square polynomial is
dominated coefficientwise by \(\sum_{r,r'}|G_{rr'}|^2\);
no congruence substitutes for the actual score. By (1)
and Minkowski,
\[
 \left(\sum_{d\ne0}S_{p,q}(d)^2\right)^{1/2}
       \ll M^\eta L_{p,q} W_q ,
 \qquad
 \left(\sum_{d\ne0}S_{p,q,m}(d)^2\right)^{1/2}
       \ll M^\eta L_{p,q,m} W_{qm},                       \tag{2}
\]
where \(W_k\) is the total number of nonzero actual
\(k\)-stride chords before subsetting. In the independent
outer-stride construction one uses the first bound;
there is no extra inner \(m\)-contact in that case.
Restricting to the closed \(q\)-branch is essential: the
free bottom chord on an open path need not belong to
these banks.

## 2. The residual thresholds at the three normalizations

Put \(P_1=n^a,P_2=n^b,R_0=n^\kappa\) as in the extraction
notes. Logarithms below can be absorbed into \(M^\eta\).
Typical \(q\)'s have \(W_q\ll n^{2+\epsilon}/P_2\);
\(\sum_q W_q\ll n^2\). In the coherent case one may
likewise keep only good \((q,m)\)'s with
\(W_{qm}\ll n^{2+\epsilon}/(P_2R_0)\), since
\(\sum_{q,m}W_{qm}\ll M^\eta n^2\) by divisor enumeration
on actual nonzero gaps. Markov excludes only a vanishing
fraction of labels, and the positive lower applies
uniformly to the retained labels. The normalization
for a **single prescribed** \(m\) is different: the latter
average cannot assert a factor \(1/m\) in \(W_{qm}\).

Use the weighted root-mean-square of \(L_{p,q}\)
with weights \(W_q^2\) in the first two cases, and that
of \(L_{p,q,m}\) with weights \(W_{qm}^2\) in the third.
Call this quantity \(L_{\mathrm{rms}}\). Formula (2)
bounds the aggregate closed inner square mean by
\[
   O(M^\eta L_{\mathrm{rms}}^2 n^4 P_1/P_2)
   \quad\text{or respectively}\quad
   O(M^\eta L_{\mathrm{rms}}^2 n^4 P_1/(P_2R_0)).
\]
When an independent \(m\)-stride is used, one can
dominate the restricted inner profiles by the \(q\)-only
profiles and sum over \(m\mid d\) at the nonzero \(d\)
at cost \(M^\eta\), not \(R_0\).

Pair with the outer true score profile by Cauchy.
For each \(d\ne0\) only boundedly many \(p,q\) divide
it in the relevant bands, and divisor-many \(m\mid d\)
can occur where an \(m\)-stride is used. Every outer
coefficient is bounded by the unrestricted true
\(R_{\mathrm{out}}(d)\), whose square sum is \(T\).
Thus the second Cauchy factor is \(O(M^\eta\sqrt T)\)
in all three cases. If the closed branch carries
a positive proportion of the corresponding forced
mass, we necessarily have, up to subpower losses,
\[
\begin{array}{ll}
 \text{unrestricted outer (mass }T/P_1\text{):}
     &L_{\mathrm{rms}}\gtrsim
           \sqrt{T P_2/(n^4 P_1^3)},\\[2mm]
 \text{independent }m\text{ (mass }T/(P_1R_0)\text{):}
     &L_{\mathrm{rms}}\gtrsim
           \sqrt{T P_2/(n^4 P_1^3R_0^2)},\\[2mm]
 \text{coherent }m\text{ (mass }T/(P_1R_0^2)\text{):}
     &L_{\mathrm{rms}}\gtrsim
           \sqrt{T P_2/(n^4 P_1^3R_0^3)} .
\end{array}
\]
At \(P_1=P_2=n^{1/2+\delta/8}\) and \(T\ge n^{5+\delta}\)
the respective powers are
\(3\delta/8,\ 3\delta/8-\kappa,\ 3\delta/8-3\kappa/2\).
They are positive in their stated balanced extraction
ranges. For coherent **prescribed** \(m\), replace
\(R_0^3\) by \(m^6\) in the last displayed denominator,
using the \(q\)-only square budget. These implications
apply to the closed mass if that case carries the lower;
they do not show the open case is populated, nor prove
that actual row-pair chord banks have low scalar energy.

## 3. The same row bound for integer polynomial charts

The fixed-length partition is a particular case of an
actual one-parameter chart cover. In each bank, assign every
actual chord to one of the supplied charts; no disjointness
of the originally supplied charts is needed. A chart may
depend on the whole actual set and the indicated residue
row pair. Suppose its endpoints are
\[
                         x=f(t),\qquad x'=g(t)
\]
at integer parameters \(t\), with fixed bounded degrees
and uniformly polynomial coefficient height, and choose
one actual parameter representative per actual chord.
Rational polynomial coefficients are allowed after clearing
denominators. If both coordinate functions are constant,
there is at most one actual chord. Otherwise set
\(D_0=\max(\deg f,\deg g)\ge1\), and discard an identically
diagonal chart \(f=g\), which has no allowed chord.
For the fixed cubic \(P(X)=aX^3+bX^2+cX+d_0\) the score
polynomial factors as
\[
 P(f(t))-P(g(t))
   =(f(t)-g(t))\bigl[a(f(t)^2+f(t)g(t)+g(t)^2)
                                  +b(f(t)+g(t))+c\bigr].
\]
The quadratic expression in square brackets has degree
exactly \(2D_0\): its leading coefficient divided by
\(a\) is the positive definite quadratic applied to
the two leading degree-\(D_0\) coefficients, not both
zero. The rest of that bracket has degree at most
\(D_0\). Hence the score polynomial has degree at least
two. Also \(|t|\le M^{O(1)}\) at all actual hits by the
elementary polynomial root bound applied to one
nonconstant coordinate equation.

After multiplying the chart score polynomial by an
integer common denominator, its nonzero differences
factor by \(t-t'\). Each signed divisor leaves a
nonconstant difference polynomial in the base parameter
(the score degree is at least two). Thus any nonzero
actual score difference has \(O(M^\eta)\) chart
representations. The zero difference has \(O(N)\)
representations for \(N\) assigned actual chords, since
the score polynomial has bounded-degree fibres.
Consequently this chart obeys
\(\|G_{\rm chart}\|_4^4\ll M^\eta N^2\),
just like a fixed-length bank.

The same conclusion holds for bounded-degree rational
functions of an integer parameter with polynomial
height. If some coordinate is \(A(t)/B(t)\) in coprime
integral polynomials with \(B\) nonconstant, its
integrality forces \(B(t)\mid A(t)\); the nonzero
resultant of \(A,B\) then gives only divisor-many
nonzero values of \(B(t)\) and hence divisor-many
integer \(t\)'s. Poles are not actual positions.
This case has subpower size outright. If neither
coordinate is genuinely nonpolynomial, apply the
just-proved polynomial case.

Thus all the same closed-branch bounds hold with
\(N_{rr',h}\) replaced by the populations assigned to
the actual chart pieces in the bank. This can treat
varying true gaps when the endpoints have a short
integer-parameter chart cover. It does not establish
that such a cover is forced, nor cover arbitrary
rational (noninteger) parameter values.
