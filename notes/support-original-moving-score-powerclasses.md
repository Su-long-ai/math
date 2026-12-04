# A moving exact powerclass receiver from just one actual source chord

**Original global fifth-scale receiver.** Let \(A\) be the original
one-sign cubic palette, \(|A|=n\), height \(M\le n^{O(1)}\), with the
standard zero-score and exact diagonal losses already removed.
In an original true score array use the ordinary ordered nonzero
chord scores
\[
                 G-I=H-J=t\ne0,\qquad G-H=I-J=h\ne0 .
\]
After specifying the two actual roots of the **one** source chord
bearing \(G\), allow an arbitrary list of at most \(B\) exact
rational powerclasses for either \(t\) or \(h\), for any fixed
exponent \(d\ge2\). Then the number of original true eight-root
occurrences passing the forecast is
\[
                             \ll_{f,d,\epsilon} M^\epsilon Bn^5 .
\]
The matching and the choice \(t\) versus \(h\) can be selected for
each source chord (split two cases). No symmetry or reverse list
degree is required. Any original divisor-attached marks on the
nonzero exact differences cost just \(M^\epsilon\).
This is a coarse early exact forecast receiver, not an inference
from a single finite-field character.

### Arithmetic: a uniform pair of translates of powerclasses

Fix nonzero integers \(D_1,D_2\) of polynomial height and a nonzero
\(b\) of polynomial height. The number of integer solutions of
\[
                    D_1 u^d-D_2 v^d=b
\]
in any polynomial-height box is \(M^\epsilon\), uniformly in
\(D_1,D_2,b\), for fixed \(d\).
Multiply by \(D_1^{d-1}\), put \(X=D_1u,Y=v\),
and factor \(X^d-D_1^{d-1}D_2Y^d\) into its **monic integral**
homogeneous factors. The value of each factor is a nonzero
integer divisor of \(D_1^{d-1}b\). If there is any irreducible
factor of degree at least two, choose one: it is the norm of the
algebraic integer \(X-\alpha Y\) in a number field of degree at
most \(d\), where \(\alpha\) is a root of that factor evaluated
at \(Y=1\). The principal ideal is one of \(M^\epsilon\) possible
ideal divisors of the fixed rational norm: for a rational prime
of valuation \(a\), at most \(d\) prime ideals can occur and
their valuations are at most \(a\). Rank or regulator of a
moving field is not required.

For one ideal, all its retained generators differ by units.
All conjugates of each original generator are polynomially
bounded, and bounded below by an inverse polynomial since its
nonzero integral norm has absolute value at least one.
The logarithmic vectors of the possible relative units thus
lie in a box of diameter \(O_d(\log M)\).
Their distinct vectors are separated by a positive constant
depending only on \(d\): units whose conjugates all have
absolute values in \([e^{-1},e]\) have minimal polynomials
in a finite degree-bounded coefficient set, and only a root
of unity can have all those absolute values exactly one.
For the latter fact the powers of an algebraic integer with
all conjugate absolute values one have only finitely many
possible minimal polynomials and hence finitely many values.
The kernel of the logarithmic map is a bounded root-of-unity
group for the same bounded-degree polynomial reason.
Thus each ideal yields only \(O_d((1+\log M)^d)\) choices.
One algebraic integer \(X-\alpha Y\) reads \(X,Y\) uniquely
because \(\alpha\) is irrational. If the binomial instead
splits entirely into rational linear factors, choose any two
distinct ones (the constant in the binomial is nonzero):
their two divisor-bounded values determine \(X,Y\).
All claims are uniform in the moving coefficients.

### Early moving menus, including translated predictions

Let \(\mathcal D\) be the actual dictionary of integer nonzero
chord scores, \(|\mathcal D|\le n^2\). Each \(G\in\mathcal D\)
has \(L=M^{o(1)}\) true source chords by the nonzero cubic
difference divisor bound. For a true chord \(e\) with score \(G\),
we may even allow at most \(B\) different tests
\[
                 G-I\ \in\ b_{e,j}+D_{e,j}\mathbb Z^d ,
\]
where \(\mathbb Z^d\) here means \(\{u^d:u\in\mathbb Z\}\),
not a Cartesian lattice. All displayed constants have
polynomial height (empty classes may be dropped and nonzero
\(D\)'s may use signed \(d\)-power-free representatives).
Associate the effective centre and class
\((c,D)=(G-b_{e,j},D_{e,j})\) to the test, identifying duplicate
pair labels. Put a weight on each distinct centre-class vertex
equal to the number of its physical source forecasts. Let \(K\)
be the maximum such weight; the total weights are at most \(Bn^2\).
Join such a vertex \((c,D)\) to the actual score \(I\) when
\(c-I\in D\mathbb Z^d\setminus\{0\}\).

Two distinct vertices having the same centre have no common
nonzero target score, since their \(d\)-powerclasses differ.
Two vertices with different centres have at most \(L\) common
target scores, by the same uniform two-power equation.
For each fixed \(d\), take canonical classes in
\(\mathbb Q^\times/\mathbb Q^{\times d}\) (sign is retained for
even \(d\) and absorbed into the lifting variable for odd \(d\)).
Let the total weighted edge count be \(S\). Cauchy in \(I\)
gives the exact useful degree ledger
\[
 S^2\le|\mathcal D|\left(KS+L(Bn^2)^2\right),\qquad
 S\ll n^2 K+L Bn^3 .
\]
Here the diagonal terms use \(b_v^2\deg(v)\le K b_v\deg(v)\);
the off-diagonal use the uniform common-neighbour bound.
The omitted value \(I=c\) costs at most \(Bn^2\) edges
with weights. All actual target chord lifts add just \(L\).

Each retained true ordered pair \((G,I)\) reads its exact \(t\),
and there are at most \(Ln^2\) true pairs \((H,J)\) at that difference:
choose either actual chord, then read the other's exact score and
use the nonzero binary divisor bound. Thus the total cost in the
translated variant is
\[
                           \ll L(n^4K+Bn^5).
\]
The same bound for \(h\) follows by reading \((G,H)\) first and
\((I,J)\) second; this is re-enumeration of the exact same genuine
eight roots, not a transported finite-field statistic.
In the original unshifted option \(b_{e,j}=0\), deduplicate
each source menu and \(K\le L\) by the dictionary source lift
bound. One can also use moving shifts when a single
centre-class pair has at most \(M^{o(1)}n\) source forecasts.

For example, all exact \(t\)'s in one prescribed integer squareclass
(including perfect squares) are globally payable even when the native
prime dividing \(t\) is free to vary and potentially contributes
a higher valuation. The statement holds separately on any fixed
finite list of exponents. It neither supplies a short class menu on the
genuine excess nor confuses the matching-gap product with the
shared scalar level itself. The unrestricted scalar eighth remains open.


### Two true diagonal chords: one determinant powerclass now reads the missing two

The two superlinear marked axes on the original array satisfy
\[
         t+h=G-J,\qquad GJ-IH=t h .
\]
For fixed complete actual opposite diagonal chords of scores \(G,J\),
with \(G-J\ne0\), one exact \(d\)-powerclass of \(th\) already
gives at most \(L\) possible true opposite completions. More generally
one can prescribe the \(d\)-powerclass of \(t^a h^b\) for any fixed
integer exponents \(a,b\) individually coprime to \(d\). In particular
the literal score ratio \(t/h\) works for every fixed \(d\).
Gauges determined by the already read diagonal may be absorbed
into the class. These are the **exact cubic
scores**, not the integer raw-gap matching products.

Indeed \(g=\gcd(|t|,|h|)\) divides the already read nonzero \(G-J\).
Divide by \(g\); the two quotients are relatively prime. For fixed
\(g\), the prescribed class of \((t/g)^a(h/g)^b\) has a signed
canonical power-free representative of polynomial height. Each prime
in its support occurs in just one of the two quotients, and the
nonzero valuation remainder there is determined by the appropriate
inverse of \(a\) or \(b\) modulo \(d\). A prime not in its support
can only occur to a \(d\)-multiple valuation. Thus the possible
two power-free representatives \(\alpha,\beta\) in
\(t/g=\alpha u^d,\ h/g=\beta v^d\) form a divisor-sized menu
(allow both possible sign assignments when \(d\) is even).
Then \(\alpha u^d+\beta v^d=(G-J)/g\ne0\) is the exact uniform
binomial norm above. The answers read both \(t\) and \(h\), hence
\(I,H\) and their true binary lifts. In particular an arbitrary
per-diagonal menu of \(B\) classes costs \(\ll L Bn^4\), allowing
\(B\le Ln\) at fifth scale. If an actual mark \(p\mid t,p\nmid h\)
or \(Q\mid h,Q\nmid t\) has valuation not multiple of \(d\), its
prime name already divides the supplied class representative;
this extra observation is not needed for the fibre bound.

If the diagonal scores coincide, there are only \(L n^2\) actual
source diagonal pairs and, for each, at most \(Ln^2\) choices
for the other diagonal (one true chord fixes the other's score).
This entire case is already globally paid. The present terminal is
compatible with the
[ambient superlinear two-axis array](../notes/original-superlinear-two-axis-ambient-exactification.md),
but the supplied \(p\mid t,Q\mid h\) alone do **not** give such
an integer class or a short class menu. In fact the
[fixed-diagonal growing fixture](support-fixed-diagonal-superlinear-prime-names.md)
must spread over near-linearly many exact determinant classes
by this uniform fibre bound.
