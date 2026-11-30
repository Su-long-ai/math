# A row-wide \(q\)-adic determinant for a true depth-two cubic flower

**A genuine auxiliary-curve construction, with a scale limitation.**
All actual points in one supplied third square row can lie on one
bounded-degree auxiliary digit curve without any common residue of their
three **short digits**. At the full widths in the current reduction the
condition requires \(\beta>0.06931\ldots\) without the own prime; it does not prove this for arbitrary small
\(\beta\) or sum over all actual third rows. The low-degree and rational
curve cuts do not apply to an arbitrary auxiliary curve output here.

Use the same actual anchors \(x,y\), true \(q^2\)-contacts, fixed actual
mate \(a\), and supplied true third row \(r\bmod q^2\) as in the
[companion line cover](anchored-hexagon-third-row-lattice-lines.md).
For \(f(T)=T^3+kT\), \(d_0=f(y)-f(x)\), write
\[
 c=x+q^2C,\qquad d=r+q^2E,\qquad b=r+q^2(E+\lambda).
\]
Assume \(q\nmid f'(x)\). The equation
\(f(a)+f(b)-f(c)-f(d)=d_0\) is precisely \(F(C,\lambda,E)=0\), where,
putting \(u=q^2\) and \(K=(f(y)-f(a))/q^2\in\mathbb Z\),
\[
\begin{split}
 F &=F_1+uF_2+u^2 F_3,\\
 F_1 &=K+f'(x)C-f'(r)\lambda,\\
 F_2 &=3xC^2-3r\big((E+\lambda)^2-E^2\big),\\
 F_3 &=C^3-(E+\lambda)^3+E^3 .
\end{split}
\]
Here \(F_j\) has total degree at most \(j\), with **the first equation
linear**. This low-degree reduction uses the real \(q^2\)-row of \(d\);
letting \(d\) have its full unnormalized width would instead give a
cubic modulo \(q^2\).

The primitive integer polynomial \(F\) is absolutely irreducible.
Its top form is \(q^4F_3\), and
\((E+\lambda)^3-E^3=\lambda(3E^2+3E\lambda+\lambda^2)\) is not a
cube even in \(\mathbb C(E,\lambda)\): the factor \(\lambda\) is
simple. Thus \(F_3\), monic cubic in \(C\), is absolutely irreducible,
and a factorization of \(F\) would factor the top form. Its content
divides \(q^4\) by the pure \(C^3\) coefficient, and is prime to \(q\)
by the \(C\)-linear coefficient.

## 1. A determinant valuation without fixing either free residue

In \(\mathbb Z_q[\lambda,E][[u]]\) solve the displayed equation in \(C\)
as \(C=\sum_{j\ge0}u^j P_j(\lambda,E)\), treating the coefficients
\(x,r,k,K\) as fixed. One has \(\deg P_j\le j+1\). Indeed \(P_0\)
is the affine solution of \(F_1=0\). In the recursion for the
coefficient of \(u^j\), the linear term in \(P_j\) has unit coefficient
\(f'(x)\). A monomial of degree \(s\le2\) in \(uF_2\) involves
total substitution order \(j-1\) and has output degree at most
\(s+j-1\le j+1\), including the unchanged \(\lambda,E\)
as degree-one terms of order zero. The same count for \(u^2F_3\)
uses \(s\le3\). At every genuine integer point, the series at \(u=q^2\)
gives the true \(C\) in \(\mathbb Z_q\): it solves the equation, and
two solutions with the same \(\lambda,E\) would have difference times
a \(q\)-adic unit equal to zero, since \(F(C)-F(C')\) is
\((C-C')(f'(x)+q^2\cdot\hbox{integer})\).

Fix a total-degree cutoff \(W\ge3\). The evaluation column of any
degree-\(\le W\) monomial, after the substitution, has at order
\(q^{2j}\) the evaluation of a two-variable polynomial of degree at
most \(W+j\). Given \(s\) chosen points, the space over
\(\mathbb Q_q\) spanned by evaluations of such polynomials up to depth
\(j\) has dimension at most \(m_j=\binom{W+j+2}{2}\).
In a wedge expansion of \(s\) columns, at most \(m_j\) of the selected
orders in any nonzero term can be at most \(j\). The sum of their orders
is therefore at least \(\sum_{j\ge0}(s-m_j)_+\). Truncate the series at any
larger finite depth to make this an argument for congruence of ordinary
integer determinants. **Every** degree-\(W\) evaluation minor of size
\(s\) on that actual row is divisible by
\[
 q^{\,2\sum_{j\ge0}(s-\binom{W+j+2}{2})_+}.
 \tag{1}
\]
The column weights are not assumed to correspond to a fixed pair
\((\lambda,E)\bmod q\). The loss in ignoring a genuine own \(p\) row
here is in the archimedean/box side, not in (1).

## 2. A single bounded-degree curve on a row-wide short box

Let \(q\asymp n^b\), and let \(|C|,|\lambda|,|E|\ll n^w\).
We may translate all three digit boxes by integer origins: the
degree-three top form and the \(q\)-unit linear coefficient of \(C\)
are unchanged modulo \(q\); the translated equation still has the
same \((1,2,3)\) degree filtration after grouping the powers of \(q^2\).
By the lattice argument in the [plane-curve determinant
note](anisotropic-coefficient-sensitive-plane-curve-count.md#weighted-lattices),
applied to monomials in **three** variables with quotient by the
primitive principal ideal \((F)\), the rank of the evaluation lattice is
\[
 s=\binom{W+3}{3}-\binom W3=\tfrac32W^2+O(W).
\]
For clarity, put the length \(n^{w\deg m}\) on the coefficient
basis vector for \(m\), and use the dual metric on evaluations.
The metric volume of multiplication by \(F\) on the monomials of
degree \(\le W-3\) is bounded below, up to a fixed cutoff constant,
by the scaled height of \(F\) to the power \(\binom W3\) times the
volume of those monomials. This holds uniformly by compactness of
unit-norm multipliers and injectivity of polynomial multiplication.
The primitive annihilator lattice has this volume divided by
the full monomial lattice volume, by saturation and orthogonal projection.
The scaled height of \(F\) is \(\gg q^4 n^{3w}\). Consequently its
annihilator lattice has determinant at least
\[
 n^{-\,\left(w-\frac23 b\right)W^3-O_{b,w}(W^2)} .
\]
Here the total-degree shell \(W-2,W-1,W\) has sum of weights
\(\frac32 w W^3+O_w(W^2)\), and the multiplier height exponent times
\(\binom W3\) is \((4b+3w)W^3/6+O_{b,w}(W^2)\).
Every evaluation vector in the dual metric has bounded norm.
For \(s\) independent evaluations their wedge is an integer multiple
of a primitive lattice wedge. Its ordinary-coordinate minors are all
divisible by (1), so the same is true of that integer multiplier.

The sum in (1) is
\[
 (\sqrt3-4/3)W^3+O(W^2),
\]
by summing \(\frac12(3-(1+t)^2)\) for \(0\le t\le\sqrt3-1\).
Thus if
\[
                   w<(2\sqrt3-2)b
 \tag{2}
\]
with fixed positive margin, choose large fixed \(W\) and then large
\(n\). The forced volume of a nonzero wedge exceeds its constant
metric bound. All integer points on the row-wide digit box lie on
one \(G(C,\lambda,E)=0\) of degree at most \(W\) not divisible by
\(F\). A polynomial-height integer \(G\) can be chosen by bounded
evaluation minors. Since \(F\) is irreducible and genuinely
depends on \(E\), the resultant in \(E\) of \(G,F\) is nonzero
(or \(G\) itself is independent of \(E\)). This supplies a single
bounded-degree, polynomial-height polynomial in the actual
\((C,\lambda)\), with no line/rationality assumption. A nonzero
actual \(\lambda\) makes the score quadratic in \(E\), so the
projection has bounded genuine completion multiplicity.

The preceding elementary rank bound gives \(\beta>0.07735\ldots\)
at the full widths \(w=1-2\beta,\ b=1/2+\beta\). A support refinement
from the genuine factor \(\lambda\) lowers this threshold.

## 3. Support refinement and the true own prime

Every \(E\)-dependent term of the equation is on the right side of
an equation \(h(C)=S(\lambda,E)\) and is divisible by \(\lambda\),
with \(E\)-degree at most two. Here \(h\) has coefficients independent
of \(\lambda,E\), zero constant term, and \(q\)-unit derivative at
zero: one can take
\(h(C)=f'(x)C+3uxC^2+u^2C^3\), moving all other terms of \(F\)
to \(S\). By formal inversion after scaling by \(u\), each coefficient
in \(C=\sum_{i\ge1} u^{i-1} b_i S^i\) is \(q\)-integral.
Thus every output monomial \(\lambda^A E^B\) of a source monomial
of total degree at most \(W\) satisfies \(B\le W+2A\): apart from
the original \(E\)-powers of total degree at most \(W\), each
contributed \(E\)-power comes from one of the factors of \(S\)
bearing \(\lambda\), and a factor contributes at most two.
Together with \(A+B\le W+j\) at order \(u^j\), the number of available
monomials up to that order is at most
\[
      m_j^* = W^2/2+Wj+j^2/3+O(W+j).
\]
Indeed the excluded upper-left wedge of the \(A+B\le W+j\) triangle
has area \(j^2/6\), with vertices \((0,W),(0,W+j),(j/3,W+2j/3)\).
The filtration argument applies with this smaller rank in (1).
Writing \(z=(\sqrt{21}-3)/2\), the new leading deficit is
\[
       K_0 W^3,\quad K_0=z-z^2/2-z^3/9=0.423169155\ldots;
\]
\(z\) is the positive root of \(1-t-t^2/3=0\). We may obtain the
height gain in arbitrary translated boxes, using a unimodular
integer change of polynomial bases after the universal determinant
divisibility for original coordinates has been proved.

At full widths the new inequality is
\[
          (1+2\beta)K_0>(4-16\beta)/6,
          \qquad\text{equivalently}\qquad
          \beta>0.06931317\ldots .
\]
This is still not the arbitrarily small \(\beta\) regime. The
separate true own prime strengthens it. Retain \(p>3,\ p\ne q\),
\(p\asymp n^\alpha,\ 0<\alpha<1-2\beta\), with
\(p\mid x-y,a-d,b-c\). Then
\[
           E=E_*+pV,\qquad C=\lambda+\gamma+pU
\]
with fixed representatives from \(d\equiv a,\ b\equiv c\pmod p\):
\(E_*=(a-r)q^{-2}\) and \(\gamma=(a-x)q^{-2}\) modulo \(p\).
The entire transformed polynomial has content exactly \(p\).
All coefficients vanish modulo \(p\), by substituting these real
row relations into the original cubic equality with \(q\) a unit.
The two top coefficients \(p^3q^4 U^3\) and \(3pq^4 U\lambda^2\)
restrict the content to a divisor of \(p q^4\); the \(U\)-linear
coefficient divided by \(p\) is a \(q\)-unit. The primitive transformed
height is at least \(n^{4b+3w-\alpha}\), using the mixed top coefficient
and box weights \(w-\alpha,w,w-\alpha\).
The affine transformation over \(\mathbb Z_q\) preserves the determinant
divisibility because \(p\) is a \(q\)-unit; its determinant and the
denominators of its inverse are \(q\)-units. In the dual metric the
total-degree shell uses the average coordinate weight \(w-2\alpha/3\).
At full widths, the improved sufficient condition is consequently
\[
                (1+2\beta)K_0>(4-16\beta-5\alpha)/6.
\]
No true length, exact third center or pair of other free digit
residues was fixed in this determinant argument.

When the auxiliary curve exists it gives a further local cap.
At fixed \(x,y,q,a,r\) outside the separately budgeted exceptional
\(a\)'s of the [third-length forecast](anchored-hexagon-third-length-curve-forecasts.md),
factor the output over \(\mathbb Q\). Its nonvertical components of
degree at most two are divisor-thin by that note. The absolutely
irreducible components of degree \(e\ge3\) have
\(O(M^\eta n^{w/e})\) integral \((C,\lambda)\) by the same
coefficient-uniform affine determinant bound there (or the
[rectangular estimate](anisotropic-coefficient-sensitive-plane-curve-count.md)
with \(B\ge D\)). Components irreducible but not absolutely
irreducible have only boundedly many rational points, by intersecting
two distinct conjugates. A component at a fixed nonzero \(\lambda\)
gives a two-variable equation in \(C,E\), cubic in \(C\) and
quadratic in \(E\); its discriminant in \(E\) is genuinely cubic in
\(C\), so it is absolutely irreducible. Its primitive top \(C^3\)
coefficient has size \(q^4\) because the \(C\)-linear coefficient
is a \(q\)-unit. The rectangular estimate thus gives
\(O(M^\eta n^{\max(0,(1-10\beta)/9)})\) at full widths.
Altogether there is a uniform local \(O(M^\eta n^{(1-2\beta)/3})\)
cap on the stated auxiliary-curve regime (in addition to the line
cover cap where that is stronger). Nothing here bounds the number
of contributing true third rows or sees the arbitrarily small
excess where the threshold fails. This is not an upper on the
unrestricted score incidence.

[Exact arithmetic regression](../experiments/anchored_row_wide_pad_det_checks.py)
verifies the expansion, finite implicit-degree statement and
a 10-by-10 determinant on a full range of distinct digit residues.
The modular test tuples are not asserted to be actual scalar
equalities.


## 4. Combining the resulting curve with the true row lattice

One can reduce the local projection bound further **after** the row-wide
determinant has supplied its auxiliary curve. Take a reduced two-vector
basis of the actual \((C,\lambda)\) lattice modulo \(p,q^2\) from the
[line cover](anchored-hexagon-third-row-lattice-lines.md). Its covolume is
\(p q^2\); let \(\ell\) be its shortest length. In the induced coset chart
the two box sides are \(\ll(M/q^2)/\ell\) and
\(\ll(M/q^2)\ell/(p q^2)\) by constant-angle lattice reduction. The
coordinate change has polynomial-height rational coefficients and
preserves irreducibility and total degree. If one side is bounded,
the original lattice parallel-line count is already subpower (including
the fixed exceptions budgeted there).

Otherwise let \(b_1\ge b_2>0\) be the resulting two box exponents,
with \(b_1+b_2=1-6\beta-\alpha\) up to arbitrarily small margin.
For a geometrically irreducible projection component of total degree
\(e\ge3\), its rectangular weighted degree is at least \(e b_2\).
Using only the basic rectangular bound \(B\ge D\) gives a point count
\(M^\eta n^{b_1/3}\). The independent line cover gives \(M^\eta n^{b_2}\).
Thus their joint degree-\(\ge3\) bound has exponent
\[
 \min(b_1/3,b_2)\le (1-6\beta-\alpha)/4
\]
and for equally sized exponents this improves further to
\((1-6\beta-\alpha)/6\). The low-degree nonvertical components and
constant-length components still use the separate cases above.
This local improvement does not weaken the condition for obtaining
the auxiliary curve, or force few actual third rows.
