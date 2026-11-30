# A fixed third length at two actual deep anchors, and a sharp linear-size fixture

Use the genuine common-depth-two branch of the [own-chord flower
extraction](depth-two-hexagon-fixed-own-chord-flowers.md), with integral
depressed cubic \(f(T)=T^3+kT\), \(M\asymp n^2\), and
\(q\asymp Q=n^{1/2+\beta}\), \(0<\beta<1/2\). All six roots are
distinct. The positives are \(x,a,b\); the negatives are \(y,c,d\).
The two real anchors are \(x,y\), with fixed nonzero four-root score
\[
 d_0=f(y)-f(x)=f(a)+f(b)-f(c)-f(d).
\]
The three exact square contacts are \(q^2\parallel a-y,\ q^2\parallel
c-x,\ q^2\parallel b-d\). The own prime may also satisfy
\(p\mid x-y,\ a-d,\ b-c\); the following bound does not need these last
congruences. This note neither proves a generic \(M^\eta n\) bound
at the two anchors nor forces a bounded-degree curve cover.

## 1. A coefficient-height gain after exposing one mate and the third length

Fix the actual \(a\), as well as \(x,y,q\), and prescribe the exact signed
length \(\lambda=(b-d)/q^2\). Thus \(\lambda\ne0\) and \(q\nmid\lambda\).
Write \(c=x+q^2 C\) and \(b=d+q^2\lambda\). The remaining equation is
\[
 \Phi(C,d)=\frac{f(x+q^2 C)-f(a)+d_0-
                    (f(d+q^2\lambda)-f(d))}{q^2}=0.
 \tag{1}
\]
The constant term is integral because \(f(x)-f(a)+d_0=f(y)-f(a)\)
and \(q^2\mid y-a\). More explicitly,
\[
 \Phi(C,d)=q^4 C^3+3xq^2 C^2+(3x^2+k)C
 -3\lambda d^2-3q^2\lambda^2d+
 \frac{f(y)-f(a)}{q^2}-q^4\lambda^3-k\lambda .
 \tag{2}
\]
Thus no mixed monomial in \(C,d\) occurs. The leading coefficients
\(q^4,-3\lambda\) are coprime for \(q>3\), so \(\Phi\) is primitive.
Its discriminant as a quadratic in \(d\) is a cubic in \(C\), with
leading coefficient \(12\lambda q^4\ne0\); hence it is not a square
in \(\mathbb C(C)\). The leading coefficient in \(d\) is a nonzero
constant, so irreducibility over \(\mathbb C(C)\) implies absolute
irreducibility of (2).

The boxes are \(|C|\ll M/q^2\asymp n^{1-2\beta}\) and
\(|d|\ll n^2\); all coefficients have polynomial height in \(n\).
Apply the [coefficient-sensitive rectangular determinant bound,
equation (1)](anisotropic-coefficient-sensitive-plane-curve-count.md)
with weights \(b_{\rm box}=1-2\beta,\ \kappa_{\rm box}=2\).
Its weighted degree and its scaled coefficient height exponent satisfy
\[
 D=\max(3b_{\rm box},2\kappa_{\rm box})=4,\qquad
 B\ \ge\ \log_n\!\big(q^4(n^{1-2\beta})^3\big)
      =5-2\beta+O(1/\log n).
\]
Here the weighted-degree maximum comes from \(d^2\), but the
scaled-height **lower bound** comes from the coefficient of the pure
\(C^3\) monomial; it uses neither an extra monomial nor an unverified
dominance assertion about the other coefficients. Rational weights
slightly larger than the displayed weights absorb constant box factors
and cover arbitrary fixed real \(\beta\), with any prescribed positive
exponent loss. It follows that
\[
 \#\{(b,c,d)\text{ actual completions}\}
 \ll_{\eta,\beta,f}M^\eta n^\theta,\qquad
 \theta=\frac{(1-2\beta)(3+2\beta)}8.
 \tag{3}
\]
Each \((C,d)\) has at most one lift. The power gain from the raw light
row bound \(n/Q\) is
\((1/2-\beta)-\theta=(1-2\beta)^2/8>0\).
This is an upper for the entire integer curve (2), so it imposes
no extra assumption concerning distribution of \(A\).

There is a menu consequence, but quantifying it is important. At a
fixed anchor \((p,x,y)\), each actual \(a\ne y\) allows at most one band
prime \(q\): the product of two distinct band prime squares is larger
than \(O(M)\). A separately supplied list of at most \(J\) exact
third lengths at each \((q,a)\) therefore accounts for at most
\[
                 O(M^\eta J n^{1+\theta})
\]
tuples at that anchor. In the flower extraction, this beats a heavy
count \(M^{-\eta}n^{1+\epsilon}\) only in the window
\(\epsilon>\theta+\log_n J\) with a fixed positive margin, not at
arbitrary small excess. Without a menu, (3) shows local dispersion:
any \(L\) completions at a fixed \((x,y,q,a)\) require
\(\gg M^{-\eta}L n^{-\theta}\) distinct genuine third lengths. It
does not identify a supplied curve in the ordinary–square plane
before the moving tuple is known.

### Keeping the true own prime

If \(p\ne q\), \(p>3\), \(p\asymp n^\alpha\) and
\(0<\alpha<1-2\beta\), the own matching gives a smaller rectangle.
In fact \(d\equiv a\pmod p\) and \(c\equiv b\equiv a+q^2\lambda\pmod p\).
Take \(d_*\in[0,p)\) and \(C_*\in[0,p)\) in the corresponding
classes of \(d,C\), and put \(d=d_*+pD_1\), \(C=C_*+pU_1\).
Then \(\Phi(C_*+pU_1,d_*+pD_1)/p\) is integral.
For the constant term, the original numerator in (1) is zero
modulo \(p\): \(x\equiv y\), \(d_*\equiv a\) and
\(x+q^2C_*\equiv d_*+q^2\lambda\pmod p\).
Since \(q^2\) is a \(p\)-unit this also proves the assertion after
division by \(q^2\). Nonconstant terms already acquire a factor
\(p\) under substitution.

The leading coefficients after this division are \(p^2q^4\)
on \(U_1^3\) and \(-3p\lambda\) on \(D_1^2\).
Consequently the remaining content is \(p^\sigma\) with
\(0\le\sigma\le2\), since any prime factor must divide the first
coefficient and \(q\nmid3p\lambda\). If the three own \(p\)-rows
are distinct, \(p\nmid\lambda\) and \(\sigma\le1\).
If \(f'(x+q^2C_*)\not\equiv0\pmod p\), the coefficient of \(U_1\)
is a \(p\)-unit and \(\sigma=0\). Dividing this content out preserves
absolute irreducibility, as does the invertible affine substitution.

The two box weights are now \(1-2\beta-\alpha,2-\alpha\);
they are positive in the claimed window. The weighted degree is
\(4-2\alpha\), from \(D_1^2\), whereas the pure cubic term gives
\(B\ge 5-2\beta-(1+\sigma)\alpha+O(1/\log n)\).
Thus (3) also holds with the smaller exponent
\[
     \theta_p=\frac{(1-2\beta-\alpha)
                   (3+2\beta-(3-\sigma)\alpha)}{4(2-\alpha)} .
\]
Indeed \((1-2\beta-\alpha)/(2-\alpha)<(1-2\beta)/2\) and
the other factor decreases for every allowed \(\sigma\).
Using \(\sigma=2\) gives a bound uniform in all own residue patterns;
distinct or regular rows give the improved substitutions above.
This cuts the menu only with the revised margin
\(\epsilon>\theta_p+\log_n J\); a menu of that size is not forced.

## 2. Both anchors can support a linear-size long, regular family

For pure cubes take
\[
 (X,Y,Z)=(3078657,3700033,3239964),\qquad
 (A_1,B_1,C_1,D_1)=(243,1600,1587,484).
\]
For positive integers \(s,u\) put
\[
 x=Xs,\quad y=Ys,\quad
 a=Ys+A_1u,\quad b=Zs+B_1u,\quad
 c=Xs+C_1u,\quad d=Zs+D_1u.
 \tag{4}
\]
Expansion of \(x^3+a^3+b^3-y^3-c^3-d^3\) uses the following exact
identities, whose three terms correspond to the coefficients of
\(s^2u,su^2,u^3\) (the first two after removing the factor 3):
\[
\begin{aligned}
 A_1Y^2-C_1X^2+(B_1-D_1)Z^2&=0,\\
 A_1^2Y-C_1^2X+(B_1^2-D_1^2)Z&=0,\\
 A_1^3+B_1^3=C_1^3+D_1^3&=4110348907.
\end{aligned}
\]
Consequently (4) gives the very same nonzero level \(y^3-x^3\) for
the four moving roots, for all \(u\) and fixed \(s\). When
\(s/100\le u\le s/50\) the three pairs \(\{x,c\},\{a,y\},\{b,d\}\)
lie in disjoint real intervals, and within each pair the length
is a fixed positive multiple of \(u\), so all six roots are positive,
distinct and all ordinary gaps are \(\asymp s\).
The total signed ordinary defect is \(-228u\); the total signed square
defect is \(-741841632su-133776u^2\). Neither vanishes.

For the own prime \(p=19\), assume \(19\nmid s\) and choose
\(u\equiv9s\pmod{19}\). The ordered own residues of the pairs
\((x,y),(a,d),(b,c)\) are \(11s,13s,6s\bmod19\), different and
nonzero. This is a fixed own prime, not the growing own-prime
hypothesis of the main inverse. The own residues \(13s,6s\) are
opposite, so no assertion of \(p\)-derivative separation is made.

Take a large prime \(s\) and a band prime \(q<s\) outside the fixed
finite set dividing
\[
 6\cdot19\cdot A_1B_1C_1D_1(B_1-D_1)\,XYZ
             (X^2-Y^2)(Y^2-Z^2)(X^2-Z^2)(X^3-Y^3).
\]
If \(q^2\parallel u\), all three true contacts have exact depth two
with distinct unit residues \(Xs,Ys,Zs\bmod q\), and with pairwise
distinct nonzero \(3(Xs)^2,3(Ys)^2,3(Zs)^2\bmod q\). Taylor
expansion, or factorization of differences of cubes, gives exact
depth two also for their three scalar gaps.

Here is a single actual sparse support realizing the scale of this
example. Put \(N=\lfloor\sqrt s\rfloor\), \(Q=N^{1/2+\beta}\),
choose all \(J\asymp Q/\log Q\) primes in \([Q,2Q]\) outside the
finite exceptional set, and let \(L=\lfloor N/J\rfloor\).
Each \(q\) has \(\gg s/Q^2\) eligible \(u\)'s in the prescribed
interval: one class modulo \(19q^2\) subject to one excluded class
of its quotient modulo \(q\). Since \(L=o(s/Q^2)\) for
\(\beta<1/2\), select \(L\) eligible values for every \(q\). Different
\(q\)'s cannot share a selected \(u\), since the product of two
band prime squares exceeds \(s\). All roots lie in
\([1,M]\) with \(M\asymp s\). Their union has \(n\asymp N\):
there are at most \(2+4JL\) roots, and the strictly increasing
\(a=Ys+A_1u\) alone gives \(JL\asymp N\) different ones.
Thus the same two actual anchors have at least \(\gg n\) marked
tuples at genuinely many different deep primes.

One can furthermore enforce the \(q\)-light upper for this support
when \(0<\beta<1/6\). Choose independently a uniform size-\(L\)
subset of eligible \(u\)'s at each prime \(r\). At a fixed other
band prime \(q\), each of the four moving root expressions has
nonzero affine \(u\)-slope modulo \(q\). In the \(r\)-cell its
raw progression of eligible \(u\)'s before the one exclusion has
length \(\asymp s/Q^2\) and step \(19r^2\), a \(q\)-unit;
hence one root expression hits any specified \(q\)-residue in
at most an \(O(1/Q)\) fraction of the eligible cell, since
\(s/Q^2\gg Q\).
For one expression and residue the sampled total \(Z_0\)
over \(r\ne q\) has mean \(O(N/Q)\).
For each cell, sampling without replacement is bounded by
independent sampling for the elementary factorial-moment estimate:
if the population has \(W\) members, \(m\) marked, then
\(\mathbb E\binom{Z_{\rm cell}}j
 =\binom{m}{j}(L)_j/(W)_j\le (Lm/W)^j/j!\).
Independence across cells gives
\(\mathbb E 2^{Z_0}\le \exp(O(N/Q))\).
The resulting exponential tail and a union bound over the four
expressions and \(O(Q^2)\) prime-residue pairs allow all these
totals to be \(O(N/Q+\log N)\) simultaneously. The same-prime
cell contributes at most \(L\ll(N/Q)\log N\) per expression;
the two fixed anchors add at most two. Thus all marked ordinary
\(q\)-rows, and therefore all their true square subrows, have
occupancy \(O((N/Q)\log N)\) for some such real support.

This fixture gives a lower bound at the **desired** linear scale,
not above it. It does not contradict a curve cover: its four-root
ordinary coordinate is \(H=(y-x)-228u\), and the four-root square
coordinate \(K=a^2+b^2-c^2-d^2\) is quadratic in \(u\) at fixed
\(s\). The entire fixture lies on one genuine degree-two graph
in \((H,K)\). It neither supplies a heavy \(n^{1+\epsilon}\)
flower nor settles whether a generic heavy flower forces a small
curve menu.

The [integer checker](../experiments/anchored_deep_third_length_checks.py)
verifies the expansion and three exact petals.
