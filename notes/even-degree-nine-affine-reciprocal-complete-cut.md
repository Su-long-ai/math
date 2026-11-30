# Complete mixed affine reciprocal cut at the actual shared sixth scale

In a genuine pure even-\(t\) degree-nine chart with coprime
squarefree contact cubics and genuinely affine \(W^{-1}\bmod V\),
the **mixed** field case \(A_0B_0\ne0\) has its true nonzero
score \(L\) among the rational cubeclasses represented by
\[
                    2^i3^j,\qquad 0\le i,j<3 .
\]
There is no height, congruence, denominator, or native prime
condition in this arithmetic conclusion. Thus all actual ordered
same-score triple pairs in this mixed affine locus cost
\(O_\eta(M^\eta n^3)\): use the
[fixed rational cubeclass count](even-degree-nine-linear-reciprocal-b-axis-closure.md).
The two genuine pure field axes were separately paid in
[one direction](even-degree-nine-linear-reciprocal-a-axis-closure.md)
and [the other](even-degree-nine-linear-reciprocal-b-axis-closure.md).
The constant reciprocal case has its
[own cut](even-degree-nine-constant-reciprocal-flat-cut.md);
its actual cyclic case uses the
[shared regular square-contact estimate](even-degree-nine-cyclic-coupled-spacing-closure.md).
Consequently **the entire flat even-\(t\) degree-nine branch**
is paid in the regular native square-contact problem.
This does not treat nonflat charts or the unrestricted
scalar eighth moment.

## 1. Notation and the first scale

Use the [actual noncube normalized chart](even-degree-nine-noncube-quotient-and-cyclic-shapes.md)
and the [affine reciprocal normal form](even-degree-nine-linear-reciprocal-pure-axis.md)
in its original \(u\)-coordinate before setting \(d=1\):
\[
 \begin{gathered}
 R=x^3-3kx-h,\quad T=ax^2+bx-2ak,\quad Z=(x+l)R+T,\\
 RP=Z^3+KR^3-C,\qquad P=V^2W,\qquad K=1/4,\\
 a^2 k^2+a b h+k b^2=0,\quad
 C=a^3h^2-8a^3k^3-3a^2 b h k+b^3h.
 \end{gathered}
\]
Here \(a,b,k\) are nonzero. The exact constant \(C\) is the
true score \(L\) times a nonzero rational cube, since
\(C=L/\sigma^3\) in the original monic quotient normalization.
The affine condition gives \(W-V=3dQ\), \(d\ne0\), with
\[
                 Q=x^2+qx+a-2k+d^2+(q-l)q .
\]
A coordinate scaling \(x\mapsto r x\) keeping \(R,Z,P,V,W\)
monic divides \(l,q,d\) by \(r\), \(a,k\) by \(r^2\),
\(b,h,K\) by \(r^3\), and \(C\) by \(r^{12}\). The displayed
coefficient identities continue to hold.

Suppose a prime \(p>3\) genuinely ramifies in the scoreclass,
i.e. \(v_p(L)\not\equiv0\bmod3\). Write \(\nu=v_p\) on all
finite extensions. In the original field
\(k=A_0B_0L\), \(h=A_0^3L+B_0^3L^2\). The two terms in
\(h\) have different depths modulo three, with sum of depths
\(3\nu(k)\). In particular
\[
            \nu(h)\not\equiv0\bmod3,\qquad
                                2\nu(h)<3\nu(k).
\]
Apply the [first weighted reduction](even-degree-nine-linear-reciprocal-ramified-weighted-reduction.md)
at
\[
 \theta=\min\{0,\nu(d),\nu(l),\nu(q),\nu(a)/2,\nu(b)/3,
                                  \nu(h)/3,\nu(k)/2\}.
\]
If \(\theta=0\), then \(d\) is a unit and the chart normalized to
\(d=1\) is integral, contrary to the
[complete integral exclusion](even-degree-nine-linear-reciprocal-integral-ramification-exclusion.md).
A fractional \(\theta\) was
[excluded independently](even-degree-nine-linear-reciprocal-ramified-fractional-scales.md).
Thus \(\theta=-N<0\) with \(N\) a positive integer. At this
first scale \(h,k,K,d\) all have positive depths,
\(\nu(K)=3N\), and \(\nu(C)-\nu(K)=
\nu(C_{\mathrm{original}})-9\theta\ne0\).
The reduction is
\[
    \overline{R}=x^3,\quad \overline{Z}=xB(x),\quad
    \overline{P}=B^3,\quad \overline V=\overline W=B,\quad
                        B=x^3+\bar l x^2+\bar a x+\bar b .
\]
Use the [three branches separation lemma](even-degree-nine-padically-separated-critical-branches.md)
at every nonzero residue root of \(B\), over a finite extension
if necessary. It forces \(B=x^3\). Hence \(l,a,b\) all have
positive valuation as well at this first scale. The only
variable attaining the minimum \(\theta\) is therefore \(q\);
it is a unit here and \(Q(0)\equiv q^2\) is a unit. This
argument did not assume the sign of the *original* depth of \(d\).

## 2. The three second-scale alternatives

From now on \(x\) and the coefficients refer to the integral
\(q\)-unit first scale. Put \(\rho=\nu(d)>0\), so
\(W-V=3dQ\) has constant coefficient of depth \(\rho\).
Take a second scaling element of depth
\[
 \tau=\min\{\nu(l),\nu(a)/2,\nu(b)/3,\nu(h)/3,N,\rho/3\}>0.
\]
The \(k\)-weight is strictly beyond the \(h\)-weight from the
first-scale inequality. After rescaling \(P,V,W\) to stay
monic, all source coefficients and monic factors are integral.
The transformed difference \(W-V\) reduces either to zero
(if \(\tau<\rho/3\)) or to a nonzero **constant**
(if \(\tau=\rho/3\)), because its other two coefficient
depths before normalizing are at least \(\rho\).
The two quantities \(N\) and \(\nu(h)/3\) are distinct,
since the first-scale depth of \(h\) is not divisible by three.

* If \(\tau<\min(N,\nu(h)/3)\), the new \(h,k,K\) all
  vanish modulo the maximal ideal and \(P\) reduces to \(B^3\).
  The nonzero-constant difference alternative is impossible:
  \(V,W\) would then be coprime modulo the maximal ideal, so
  each would have to be the cube of a monic linear polynomial.
  Their cubic coefficients then make it impossible for their
  difference to be a nonzero constant. Hence \(V,W\) reduce to
  the same \(B\). The depths of the new \(C,K\) are positive
  and unequal: their difference is
  \(\nu(C_{\mathrm{original}})-9(\theta+\tau)\), which cannot
  be zero. Indeed if \(\tau\) has denominator one or three the
  second term is a multiple of three, and if it has denominator
  two it is a strict half integer. The separation lemma again
  forces \(B=x^3\), contrary to at least one of \(l,a,b\)
  attaining this second minimum. This pays the full subcritical
  alternative, not merely its simple residue roots.
* If \(\tau=\nu(h)/3\), the scale is fractional of denominator
  three. The new \(h\) is a unit, and \(a,l,k,K\) reduce to
  zero. The argument from the
  [first weighted reduction](even-degree-nine-linear-reciprocal-ramified-weighted-reduction.md)
  shows \(P\) is not a cube in this reduction. Hence the
  difference is a nonzero constant and \(\tau=\rho/3\).
  This is the \(h\)-leading case below.
* If \(\tau=N\), then \(K\) is a unit and \(h,k\) reduce to
  zero. The reduction of \(P\) is \(B^3+Kx^6\), which cannot
  be a cube, again by the same first weighted argument. Hence
  \(\tau=\rho/3\) with nonzero constant difference. This is the
  \(K\)-leading case below. It requires \(3N=\rho\), so it is
  not available when the original \(d\) has a denominator at
  \(p\), although we will treat it without that shortcut.

The trichotomy used only \(\rho>0\), not \(\rho\ge N\) or an
integrality condition on the original \(d\).

## 3. The two cyclic critical-value tests

We use the following basic local fact twice. Suppose a cyclic
base polynomial \(P_{\rm cyc}(x)=P_0(x^3)\) has three prescribed
simple critical roots in three distinct nonzero residue disks
permuted by \(\mu_3\). For a small analytic deformation, these
critical roots continue uniquely by Hensel's theorem and the
implicit function theorem; at the cyclic base their values
agree **exactly**, even if that common value is nonzero.
A derivative of a critical value with respect to a parameter is
just the parameter derivative of the polynomial at the critical
root, since \(P_x=0\). If the reductions of the two parameter
derivatives there are unit multiples of the two different
modes \(x\) and \(x^2\), then the two differences of the three
critical values have invertible Jacobian. This follows directly
because a linear combination of \(x,x^2\) cannot be constant on
the three distinct cubic-orbit points unless both coefficients
vanish. On the common residue ball the only parameter pair giving
three equal values is the zero pair. For example, subtract the
values at zero and at a candidate nonzero pair, divide by its
minimum positive depth, and reduce: the linear terms survive
and higher terms vanish. This is a characteristic-zero analytic
argument with unit derivatives, not an inference from a finite
field specialization.

**The \(h\)-leading reduction.** With \(y=x^3\) this reduction is
\[
 P_0(y)=y^3+(3b-2h)y^2+(h^2-3bh+3b^2)y+b^3 .
\]
Since \(W-V\) reduces to a constant and \(P_0(x^3)\) has zero
coefficients of \(x^8,x^7\), \(V,W\) reduce to cubics in \(x^3\).
Their reduced factors are coprime because the difference
is a nonzero constant. If \(b\equiv0\), then
\(V\) reduces to \(x^3-h=\bar R\), and \(W\) to \(x^3\).
Let \(v\) be an actual root of \(V\) at one of its nonzero
residue points, and \(r\) the root of \(R\) in that disk.
Here \(R'\) and \(Z'\) are units. If \(R(v)=0\), the two
exact score equations at the repeated root would require
\(Z(v)^3=C\ne0\) and \(Z'(v)=0\), impossible. Otherwise
differentiate \(RP=Z^3+KR^3-C\) at the double root to get
\(\nu(Z(v)/R(v))=\nu(K)/2>0\).
Then \(\nu(C)=\nu(K)+3\nu(R(v))\), so
\(\nu(Z(v))>\nu(C)/3=\nu(Z(r))\).
But the unit-derivative Taylor formula gives
\(\nu(Z(v)-Z(r))=\nu(v-r)=\nu(R(v))\), incompatible with
the just computed smaller depth \(\nu(C)/3\) of the two
\(Z\)-values. This excludes \(b\equiv0\).

If \(b\) is a unit in the reduction, the actual reduced double
value of \(y\) is \(y_0=(h-b)/4\), and
\(27(b/h)^2-14(b/h)+3=0\). Indeed \(y_0\ne h\): if
\(P_0(h)=0\) with \(b\ne0\), then \(b=-3h\) and \(P'_0(h)\ne0\).
At the residue double contact the exact score identity and its
derivative now give \(Z'=0\), giving the displayed \(y_0\).
The direct quadratic substitution is verified in the
[exact branch checker](../experiments/even_degree_nine_critical_branch_checks.py).
The quadratic excludes \(b/h=1,-3,5/9\) in characteristic
greater than three. Hence \(y_0,y_0-h\) and the second
derivative of \(P_0\) at \(y_0\) are units.
Fix the actual \(b,h,K\). Solve the field equation analytically
for \(k\) as function of \(a\) at \(a=k=0\);
\(k_a=-h/b\) since its \(k\)-derivative is a unit.
Then \((a,l)=(0,0)\) is cyclic. Modulo the maximal ideal,
at the prescribed three nonzero critical points we have
\[
        \partial_l P=3Z^2,\qquad
        \partial_a P=3Z^2 x^2(1+3h/b)/R .
\]
Here \(R\), \(Z\), and the displayed coefficient \(1+3h/b\)
are units. These are the \(x^2\) and \(x\) modes. Thus the
critical-value test forces the exact mixed coefficient \(a=0\),
a contradiction.

**The \(K\)-leading reduction when \(b\) is a unit.** Here
\(B^3+Kx^6=\prod_{\xi^3=-K}(x^3+(l-\xi)x^2+ax+b)\),
a product of three pairwise coprime cubics over the
algebraic closure of the residue field. Because \(V,W\)
are coprime in this reduction, each cubic must have one
double root (the three degrees of \(V\) require one in
each), and the three double roots satisfy \(x^3-a x-2b=0\).
Thus the quadratic coefficient of both \(V,W\) vanishes;
comparison of the top coefficient gives \(l=0\).
The three cubic discriminants are zero. Writing \(c=-\xi\),
they are
\(-4bc^3+a^2 c^2+18abc-4a^3-27b^2\), and \(c^3=K\);
the remaining quadratic in \(c\) has three distinct
roots. Therefore \(a=0,\ b=-4K/27\), and \(V\) reduces
to \(x^3-2b\) with distinct nonzero roots.
Fix the actual \(b,h,K\) as before; now \(h\) reduces to zero.
Use the same critical-value test, solving \(k\) in terms of
\(a\). At these residue roots \(R=2b,\ Z=3b x\),
so the two derivatives are again unit \(x^2,x\) modes
(\(k_a\equiv0\)). This excludes \(b\) unit.

If \(b=0\) but \(a\ne0\) in the residue,
\(B^3+Kx^6\) is \(x^3\) times three pairwise coprime
quadratics at their nonzero roots. Coprime \(V,W\) must
assign \(x=0\) entirely to \(W\), by its odd multiplicity
three; the remaining \(V\) degrees would require a double
root in each of three distinct quadratics with the same
constant \(a\), impossible since the three different middle
coefficients cannot all have square \(4a\).
Thus only the reduction
\[
          a=b=l=h=k=0,\qquad
             V=x^3,\quad W=x^3+K,\quad K\ne0
\]
remains. To see also \(l=0\), note that with \(a=b=0\)
the factorization is \(x^6((x+l)^3+K)\); \(x=0\) is
not a root of the last cubic since odd total multiplicity
seven cannot fit either coprime factor. The constant
difference again forces \(l=0\).

## 4. The last \(K\)-leading profile

Now \(\nu(h)=H>0\) is **not** divisible by three, because
the \(K\)-leading second scale \(N\) was integral.
Let \(A=\nu(a)\), \(B_*= \nu(b)\), and \(\xi=H/3\).
The actual \(K\) is a unit, \(\nu(k)>2\xi\), and \(a,b,l\)
have positive depths. Choose a third coordinate test at
\(w=\min(A,B_*/2,\xi)\). If \(w<\xi\), scale \(x\) at
depth \(w\), and \(P/K\) at depth \(6w\).
The reduction of \(R\) after its natural \(3w\) scaling
is \(x^3\). At this scale \(Z\), divided by an element of
depth \(3w\), reduces to \(xL_0(x)\), where \(L_0\) is
an affine polynomial having at least one of the two
coefficients nonzero. More explicitly its \(x\)-coefficient
is present if \(A=w\), its constant if \(B_*/2=w\);
the \(l,x\) and \(k,h\) terms are deeper at this scale.
Monic polynomial division in the formula for \(P\) gives
\[
          \overline{\,P(r x)/(K r^6)\,}
                            =x^6+\bar K^{-1}L_0(x)^3,
                      \qquad \nu(r)=w .
\]
Because \(W(r x)/K\) reduces to the constant one,
the exact factorization forces this to be a square of a
monic cubic. Its \(x^5,x^4\) coefficients force such a root
to be \(x^3+c\); a nonzero constant \(L_0\), a nonzero
linear-only \(L_0\), and a genuinely mixed affine \(L_0\)
all contradict this shape (inspect respectively the
\(x^3\), the constant, or the \(x^2,x\) terms).
Thus \(w=\xi\), strictly below \(A,B_*/2\) because their
equality with \(\xi\) is impossible for integral \(A,B_*,H\).

At the adapted \(h\)-scale \(\nu(r)=\xi\), put
\[
 \widehat R=R(rx)/r^3,\quad \widehat Z=Z(rx)/r^3,\quad
 \widehat P=P(rx)/r^6 .
\]
Then \(\widehat R\widehat P=\widehat Z^3+K\widehat R^3-\widehat C\).
The reduction of \(\widehat R\) is \(x^3-h_1\) for
\(h_1=h/r^3\) a unit, and \(\widehat P/K\) reduces to
\(\bar{\widehat R}^{\,2}\). Indeed
\[
 \widehat Z=(rx+l)\widehat R+A_1x^2+B_1x-2A_1k_1,\qquad
 A_1=a/r,\quad B_1=b/r^2,\quad k_1=k/r^2 ,
\]
whose displayed coefficients \(r,l,A_1,B_1,k_1\) are all
deeper than zero. Thus the actual \(V\)-roots match the
three simple residue roots of \(\widehat R\) (the rescaled
\(W\) remains a unit on this region).

Put \(m_0=\min(\nu(r),\nu(l),\nu(A_1),\nu(B_1))>0\)
and normalize \(\widehat Z\) by that depth. The effective
\(K\) in the score identity has **negative** depth
\(-3m_0\). If this normalized \(Z\) has unit derivative
at any matched residue root of \(R\), exclude it as follows.
Let \(v\) be the actual double \(P\)-root and \(r_0\) the
actual \(R\)-root in that disk. At the exact contact both
\(R(v)\) and \(Z(v)\) are nonzero (the derivative equation
with unit derivatives and \(C\ne0\) proves both).
The derivative identity gives
\(\nu(Z(v)/R(v))=\nu(K)/2<0\); therefore
\(\nu(Z(v))=\nu(Z(r_0))<\nu(R(v))\).
The Taylor difference \(Z(v)-Z(r_0)\) has depth
\(\nu(R(v))=\nu(v-r_0)\). Divide the exact relations to
get
\[
     \frac{Z(v)^3-Z(r_0)^3}{R(v)}
                      =Z(v)^2\,\frac{Z'(v)}{R'(v)} .
\]
After dividing by \(Z(v)^2\), the two reductions differ by
a factor three: the left reduces to
\(3Z'(r_0)/R'(r_0)\), the right to \(Z'(r_0)/R'(r_0)\).
They cannot be equal. This is the exact double-root
obstruction for negative effective \(K\).

Thus all grade-\(m_0\) values of \(\widehat Z'\) at the
three matched roots must vanish. Its reduction at that
grade modulo \(\widehat R\) is obtained from the exact
remainder
\[
    3l x^2+2(A_1+3r k_1)x+B_1+3r h_1-3l k_1 .
\]
The Vandermonde matrix on the three distinct roots forces
\(l,A_1\) to have depth \(>m_0\), and
\(B_1+3r h_1\) to have depth \(>m_0\), since
\(k_1\) has positive depth. Hence necessarily
\[
   \nu(l)>\xi,\qquad \nu(a)>2\xi,\qquad
   \nu(b)=3\xi,\qquad b/h\equiv-3 .
\]
This reduces the last profile to an integral third **monic**
\(h\)-scale with \(h,b\) units, \(a,k,l\) small, and negative
\(K\). (These variable names now refer to that third scaling.)

Set \(\epsilon=1/K\) and
\(F=P/K=R^2+\epsilon U\), where \(U=(Z^3-C)/R\) is an
integral polynomial. Fix actual \(h,b\), and solve the field
equation for \(a=a(k)\) near zero, using its unit derivative
\(b h\). For each of the three simple residue roots of \(R\),
the corresponding critical root \(v_i(l,k,\epsilon)\) of \(F\)
is analytic in the three small parameters, because at
\(\epsilon=0\) the derivative of \(F'\) at a root of \(R\)
is \(2R'^2\), a unit. At \(\epsilon=0\) each critical value
is identically zero as a function of \(l,k\). Consequently
\(F_i=F(v_i)/\epsilon\) is **integral analytic**, with reduction
at \(\epsilon=0\) given by \(U(r_i)\) at the corresponding
\(R\)-root. For fixed actual \(\epsilon\) and \(k=l=0\)
the three \(F_i\) agree exactly by cyclic symmetry.

The residue derivative of their differences is again
invertible. Indeed
\[
 U(r_i)=3T(r_i)^2 Z'(r_i)/R'(r_i).
\]
At the cyclic residue \(b/h=-3\) the last derivative \(Z'\)
vanishes modulo the maximal ideal, while
\(3T(r_i)^2/R'(r_i)=b^2\) is a unit.
Differentiate the exact remainder
\(Z'\bmod R=3l x^2+2(a+3k)x+b+3h-3lk\).
Since \(a_k=-b/h\equiv3\), the two derivatives in \(l,k\)
are unit multiples of the \(x^2,x\) modes, respectively.
Thus the same difference test forces \(l=k=0\) and then
\(a=0\). At actual double contact all three \(F_i\) must
be zero, so this is a contradiction in the mixed chart.

Every possibility at \(p>3\) has now contradicted genuine
score ramification. This proves the stated fixed finite menu
of rational score cubeclasses, and the absolute sixth-scale
conclusion. No general sharp bound for the ambient scalar
projection is asserted.
