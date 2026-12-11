# The whole fifth-scale pure-cubic endpoint can have only a vanishing reducible fraction

For \(A=[1,N]\), write \(\mathcal E_N\) for the full ordered original
eight-root equality \(\sum_{i\le4}x_i^3=\sum_{i\le4}y_i^3\) on \(A\).
Then
\[
 |\mathcal E_N|\sim cN^5,\qquad
 \#\{(X,Y)\in\mathcal E_N:\text{proper, and }P_X-P_Y
       \text{ is a cubic of Galois group }S_3\}=(1-o(1))|\mathcal E_N|.
\]
There is consequently also a **positive**, score-lattice-primitive example
at **critical height** \(M\asymp n^2\) with the same conclusion on the entire
unmasked original octet stock. This is stronger than the [one-layer
cliques](support-full-genuine-same-score-s3-cliques.md) as a baseline
obstruction. It does not contradict a genuinely excess-dependent
supplier with \(T_8\ge n^{5+\delta}\), and does not touch arbitrary sparse
input. The argument uses neither a model distribution nor a change of
original word weight.

## 1. Fixed actual inert residue data: reduction to ordinary shifted sums

Use \(e(z)=e^{2\pi iz}\), \(f_N(\alpha)=\sum_{1\le x\le N}e(\alpha x^3)\).
The exact input from [Brüdern–Wooley, *The asymptotic formulae in Waring's
problem for cubes*, equations (2.1), (2.5), and (2.8)](https://www.math.purdue.edu/~twooley/publ/5cubes3.pdf#page=5)
is the ordinary eighth-minor-arc result of Boklan, together with their
major-arc bound. Let \(\mathcal M_K\) denote the union over reduced
\(a/q,\ q\le K\), of \(|\alpha-a/q|\le K N^{-3}\) on the circle.
For fixed \(K\) their estimates imply
\[
 \limsup_{N\to\infty}N^{-5}
     \int_{\mathbb T\setminus\mathcal M_K}|f_N(\alpha)|^8d\alpha
      \ll K^{-c_0}\quad(c_0>0).
\]
Indeed their arcs have \(q\le N^{3/4}\),
\(|q\alpha-a|\le N^{-9/4}\). Outside them use (2.8).
Inside them use \(|f_N(a/q+\beta)|\ll
 N q^{-1/3+\epsilon}(1+N^3|\beta|)^{-1/3}\) from (2.3) and (2.5).
The \(q\)-tail and the \(\beta\)-tail from the complement of
\(\mathcal M_K\) each sum absolutely.

Fix any squarefree product \(Q\) of primes \(p>3,\ p\equiv2\bmod3\),
independent of \(N\) for now. On this ring cubing is a permutation and
the **actual raw** residue condition \(x\equiv r\bmod Q\) is exactly
\(x^3\equiv r^3\bmod Q\). Thus
\[
 f_{N,r;Q}(\alpha)
   =Q^{-1}\sum_{j\bmod Q}e_Q(-jr^3)f_N(\alpha+j/Q).
\]
There is no analogous step for a general modulus. Outside
\(\mathcal M_{QK}\), all these translates avoid \(\mathcal M_K\):
translating a reduced rational denominator \(q\le K\) by \(j/Q\) gives
denominator at most \(QK\). Minkowski and Hölder give for each fixed
ordered eight-residue tuple the same \(O(K^{-c_0}N^5)+o(N^5)\)
bound on its restricted circle integral outside \(\mathcal M_{QK}\).
This uses the unweighted complete-interval theorem, **not** any
published uniform sparse Weyl bound or an assumed AP version of Boklan.

For completeness, on any of the finitely many arcs centered at \(a/q\)
in \(\mathcal M_{QK}\), write \(\beta=\alpha-a/q\) and
\(v(\gamma)=\int_0^1 e(\gamma t^3)\,dt\). Group the restricted sum by
its periodic classes modulo \([q,Q]\): it equals
\[
 N v(N^3\beta)\,C(q,a;r,Q) + O_{Q,K}(1),\qquad
 C(q,a;r,Q)=[q,Q]^{-1}
  \sum_{\substack{z\bmod[q,Q]\\z\equiv r\bmod Q}}e_q(a z^3).
\]
The error is the elementary bounded-total-variation Riemann estimate
for each fixed progression. Integrating eight factors gives \(o(N^5)\)
error on these fixed arcs. The full singular series of their products
is absolutely convergent: expand the residue masks as above in
\(e_Q(jz^3)\), and each resulting ordinary Gauss sum has reduced
denominator between \(q/Q\) and \(Qq\), giving
\(C(q,a;r,Q)\ll_{Q,\epsilon} q^{-1/3+\epsilon}\).
The singular integral is \(J=\int_{\mathbb R}|v(u)|^8du>0\).
Let \(N\to\infty\) first, then \(K\to\infty\).

If \(F=\sum x_i^3-\sum y_i^3\), the resulting limit for any prescribed
residue tuple \(\mathbf r\bmod Q\), divided by \(N^5\), is
\[
 J\,\prod_p \sigma_p(\mathbf r),\qquad
 \sigma_p(\mathbf r)=\lim_{h\to\infty}
   p^{-7h}\#\{\mathbf x\bmod p^h:F(\mathbf x)=0\bmod p^h,\
       \mathbf x\equiv\mathbf r\bmod p \text{ if }p\mid Q\}.
\]
One way to verify the Euler normalization is to sum all additive
characters modulo a multiple \(m\) of \(Q\). Division by \(m^7\)
in the exact congruence count gives the sum of the reduced-frequency
terms over \(q\mid m\); the normalizations in the displayed
\(C(q,a;r,Q)\) are exactly their period averages. Apply the Chinese
remainder theorem, then let \(m\) run through factorials. Absolute
convergence proves the factorization. The unrestricted constant
\(J\prod_p \sigma_p\) is positive without a separate check at the bad
prime: \(\sum_s r_4(s)^2\gg N^5\) by Cauchy on the \(O(N^3)\)
possible actual scores, and the unrestricted limit just proved is
this constant.

At an inert \(p\mid Q\), the nonzero admissible vectors modulo \(p\)
are all smooth, and each has density \(p^{-7}\) by Hensel lifting.
The vector zero has density \(p^{-5}\sigma_p\): write
\(\mathbf x=p\mathbf w\), use the degree-three homogeneity and count
the two free extra digits of each of eight \(\mathbf w\) coordinates.
The total number of local score-equality vectors modulo \(p\) is
exactly \(p^7\), since the score map is a bijection in each slot.
The limiting distribution on the **actual original octets** is therefore
the product over \(p\mid Q\) of these local distributions divided by
\(\sigma_p=(1-p^{-7})/(1-p^{-5})\). This is a limit for each fixed \(Q\),
not a uniform-in-\(Q\) assertion.

## 2. Reading literal cubic types on the same positive counted octets

For each fixed scalar \(s\in\mathbb F_p\) the raw four-root roster has
exactly \(p^3\) ordered quartets. Fold its actual coefficient labels
\(P_X\) as in the [fixed-score transform](https://github.com/Su-long-ai/math/blob/d370007fba62fee2c904cd9a5700f7d3445b71e7/checkpoints/original-quartic-difference-discriminant-fourier-and-square-sieve.md#the-full-three-way-splitting-law-follows-from-the-actual-cubic-score-graph):
each label has at most \(24\) preimages. Thus the squared-fold total
over all scores is at most \(24p^4\). The centered type kernels in that
argument have norm \(O(p^2)\), so their actual total count deviates from the
nominal proportions by \(O(p^6)\) out of \(p^7\). The affine-leading-zero
branch can also be directly removed at cost \(O(p^6)\): impose
\(\sum x_i-\sum y_i=0\) and solve for one raw coordinate; the remaining
cubic score equation is not identically zero (on the eliminated
hyperplane take \(X=(1,1,0,0), Y=(0,0,0,2)\) at \(p>3\)).
Hence both the genuine irreducible degree-three type and the
linear-times-irreducible-quadratic type have limiting local probability
bounded below by an absolute positive constant at every sufficiently
large inert \(p\). The singular zero vector has no effect of larger size.

Take any \(k\) distinct sufficiently large inert primes (their abundance
is classical Dirichlet, or the elementary infinitude argument for
primes \(2\bmod 3\), since no growth rate is needed). A rationally
reducible actual cubic, including a degree drop, cannot have an
irreducible degree-three reduction at any such witness prime.
A rationally square discriminant cannot have the \((12)\) witness
at any. Thus failure of \(S_3\) has limiting upper probability
at most \(2(1-c_1)^k\). Here both the actual numerator and the
unrestricted denominator are the same original \(T_8\) ledger.
Take \(N\to\infty\) with the bank fixed, then \(k\to\infty\).
Properness follows separately with the same weights: each true
nontrivial zero signed subsum requires a second linearly independent
constraint on the eight cube residues modulo an inert \(p\); repeated
raw roots are also another independent linear equality in those cube
residues. Each has only \(O(p^6)\) vectors, with the all-zero vector
treated by its \(p^{-5}\) mass. Take \(N\to\infty\) then \(p\to\infty\).
Both exceptional sets have vanishing relative mass.

## 3. Critical-height primitive stock

Take \(d=N+1\) and \(A_N=d[1,N]\cup\{1\}\). Common raw dilation
preserves the literal splitting fields (rescale \(Z\)) and the proper
physical cube equalities. The extra root at \(1\) affects
only \(o(N^5)\) original words: the positive physical expansion
and the triangle inequality in \(L^8\) bound the number with that root by
\[
 (\|f_N\|_8+1)^8-\|f_N\|_8^8=O(N^{35/8}).
\]
Here the norm of the dilated core is exactly \(\|f_N\|_8\) by the
integer covering map of the circle. The score differences inside the
core already generate \(d^3\mathbb Z\) because
\(\gcd(2^3-1,\ 3^3-1)=\gcd(7,26)=1\); reading the new actual
difference \(d^3-1\) makes the full lattice primitive.
Thus \(n=N+1\), \(M=dN\asymp n^2\), \(T_8\sim c n^5\) and the
proportion of rationally reducible proper words tends to zero in
the full unmasked true stock. A density conclusion for reducibility
from fifth-scale mass alone is therefore false even at the intended
critical height; any valid excess-sensitive version needs an
additional quantitative mechanism.
