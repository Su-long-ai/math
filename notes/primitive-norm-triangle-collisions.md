# Genuine exact collisions across four different norm triangles

This note concerns the selected exact modular stratum in
[the nonvertical slope inverse](nonvertical-cubic-slope-inverse.md). Its construction proves nonemptiness even for one fixed input set at all primes in the relevant range, and excludes several deterministic obstructions. It does **not** produce a near-maximal count of selected collisions, or disprove a quantitative upper bound for that count.

## An exact polynomial identity

For an integer parameter $T$ consider the four ordered chords
\[
 (12T-88,9T+106),\quad (12T+88,9T-106),\quad
 (T-94,10T-8),\quad (T+94,10T+8).
\]
Write $h_i=a_i-b_i$ and $v_i=a_i^3-b_i^3$, with this orientation. Then
\[
              \sum_i v_i=0,\qquad H=\sum_i h_i=-12T .
\]
For the cubic identity, add the symmetric $+/-$ offsets; the coefficients to check are exactly
\[
     12^3+1^3=9^3+10^3,\qquad
     12\cdot88^2+94^2=9\cdot106^2+10\cdot8^2 .
\]
For $T$ sufficiently large all eight roots are positive and distinct, and the lengths, in the given orientation, are
\[
           3T-194,\quad3T+194,\quad-9T-86,\quad-9T+86.
\]
Thus absolute lengths are macroscopic and distinct. The four exact cubic norms $Q_i=a_i^2+a_ib_i+b_i^2$ are
\[
   333T^2+276T+9652,\quad333T^2-276T+9652,\quad
   111T^2-1296T+9652,\quad111T^2+1296T+9652 .
\]
They are pairwise different for all sufficiently large $T$. The signed lengths have distinct roots and all four norm quadratics are irreducible over $\mathbb Q$ (negative discriminants), pairwise nonproportional, and nonzero. Hence the polynomials $v_i=h_iQ_i$ are pairwise coprime, as are the lengths. After integer specialization, all pairwise vertical and horizontal gcds divide fixed nonzero resultants.

If $p$ is sufficiently large, $p\mid T$ and $p^2\nmid T$, all roots and lengths are $p$-units, and all norms are $\lambda=9652\bmod p$. The four residue triangles are
\[
 \{-88,106,-18\},\quad\{88,-106,18\},\quad
 \{-94,-8,102\},\quad\{94,8,-102\}.
\]
They are disjoint modulo $p$ and each chord is on a different triangle. All eight endpoint residues are distinct, so every ordinary four-root signed resultant formed from four different slots is a $p$-unit. Meanwhile $v_p(H)=1$ exactly. Thus this witness is not explained by equality of exact norms, repeated residues, same-component edges, or positive resultant divisibility at the norm prime.

The [independent exact check](../experiments/primitive_norm_triangle_collision.py) also verifies that the eight-cube collision is generically non-tangent on **every** four-versus-four local alignment: for all 36 choices of which two positive and two negative slots form the first block, and the four sign-compatible alignments of the complementary reversed block, the common level and both tangent derivatives are nonzero polynomials in $T$. A finite exceptional set of $T$ can therefore be excluded. The statement is about this exact family, not about the fraction of a hypothetical near-maximal collision count it could explain.

## One fixed set at many primes and at the critical scale

Choose a large ambient size $M$, put $n_0=\lfloor\sqrt M\rfloor$, $P=M^{1/5}$, and use every inert prime $p$ in $[P,2P]$. For each such prime choose $T_p\in[M/30,M/20]$ divisible by $p$ but not $p^2$, and include the resulting eight roots. These parameters can be chosen greedily with no overlap between families. There are $\gg M/p$ available parameters for each prime, and each old root forbids at most eight parameter choices, one per nonconstant affine form. The number of old roots is only $O(P)$, whereas $M/p\gg P$; the finite polynomial exceptional set can also be avoided. Every chosen root belongs to $[1,M]$ and has size $\asymp M$. Add $[1,n_0]$ to obtain one fixed $A$ of size $n\asymp\sqrt M$.

At each selected prime there are at most $\lceil n_0/p\rceil+O(P)\ll n/p$ roots in any residue class. Hence the usual light-class bounds hold uniformly: at most $O(n^2/p)$ zero lengths modulo $p$ (among nonzero actual chords), at most $O(n^2/p)$ ordered chords at each norm residue (at most two allowable endpoint residue classes once one root is fixed), and at most $O(n^4/p)$ for the sum of squares of the norm weights. Zero-residue deletion does not remove any of the eight distinguished roots for its chosen $p$. Moreover $p\asymp n^{2/5}$ lies in the intended range $[n^{1/3},n^{1/2-8\delta}]$ for the stated small $\delta$ and all sufficiently large $n$. Thus witnesses exist on the same input at every prime of that scale, not just on separate dilations with a different input per prime.

This construction only certifies a bounded number of displayed configurations per prime. It does not approach the aggregate forcing lower bound $n^{6-O(\delta)}/P^2$.

## Two elementary restrictions on the selected slice

**The zero two-chord subsum branch is vertical after re-pairing.** Suppose two of the four oriented lengths sum to zero modulo $p$; the complementary pair does as well. For two chords $(a,b),(c,d)$ of the same nonzero norm slope with opposite lengths modulo $p$, the identity $4Q=h^2+3(a+b)^2$ shows that their modular ordered pairs are either reversals $(c,d)=(b,a)$ or simultaneous negations $(c,d)=(-a,-b)$. In the first case replace their sum by $a^3-d^3,c^3-b^3$; in the second case use $a^3-(-c)^3,(-d)^3-b^3$. Both new lengths are multiples of $p$. Do the same with the complementary pair. The original collision is now a four-chord vertical stride collision on $A\cup(-A)$. This is an exact re-pairing, not a count at the desired exponent for primes this small. In any case some pairing has a two-chord length sum nonzero modulo $p$: if all pair sums vanished, each length would be zero modulo the odd prime.

**A fixed nonzero actual total $H$ saves one norm factor.** Suppose the ordinary total $H\ne0$ is prescribed. Then only $O(1)$ primes of size $P$ can divide it. For each good such prime choose the first two chords with equal norm in at most $\sum_\lambda W_{p,\lambda}^2\ll n^{4+\delta}/P$ ways. Choose the first root of the third chord in at most $n$ ways. The three remaining signed roots have a prescribed ordinary sum $S$ and cube sum $V$. Their three pair sums have fixed product $(S^3-V)/3$, nonzero by eight-distinctness (the two negative entries have nonzero sum, and a positive/negative cancellation would be a repeated root). Thus they lift in $M^{o(1)}$ ways. The fixed-$H$ total is $O_\eta(M^\eta n^{5+\delta}/P)$. A collection of $J$ possible nonzero $H$ values costs at most $J$ times this amount, which gives a corresponding small-support cut or lower bound on the number of occupied $H$ values. Summing this over the whole ambient range $O(M)$ does not prove a saving for the generic slice.

If all norm residue conditions are independently reimposed at a second prime scale $Q$, a direct square-of-collision extraction would pay one fourth-power Hölder factor $(PQ)^3$ for the $\lambda,\mu$ classes. Even if the necessary regularity deletions could be preserved, summing over the pair primes from the same $\alpha$ set gives the natural lower scale $n^{6-O(\delta)}/(P^2Q^2)$. Uniqueness of large prime labels for each phase normalizes only their search multiplicities; it is not an upper bound for the actual count. In particular the extra divisibility $PQ\mid H$ is not a contradiction for small $P,Q$, and taking $PQ>M$ would need a genuinely new argument to remove the $H=0$ contribution at that much smaller lower scale.

## The secondary cosine projection and its zero-defect budget

There is a stronger selection using the modified real polynomial
\[
 U_{p,\lambda,k}(\alpha)
   =\sum_{Q(a,b)\equiv\lambda}e(\alpha(a^3-b^3))\cos(2\pi k(a+b)/p),
\]
with the same regularity cuts. Its fourth power is pointwise nonnegative. Average over $k\bmod p$ and integrate over $\alpha$; the cube equality is exact, and the grid now requires $\sum_i\epsilon_i(a_i+b_i)\equiv0\bmod p$ for some $\epsilon_i\in\{\pm1\}$. Its nonnegative endpoint weight is $2^{-4}$ times the number of such sign patterns. The $k=0$ term alone supplies the original lower bound with one additional factor of order $1/P$. The repeated-root loss from the original norm selection is still at most $O(n^{5+5\delta}/P)$, and the all-exact-norms-equal loss still at most $Pn^2D_Q^3$, since the new weight is at most one. Both are negligible against $n^{6-9\delta}/(P^3\log n)$ at $P\le n^{1/2-8\delta}$.

In the quadratic field of $p^2$ elements take $\xi^2=-3$ (for the inert primes in question) and $z_i=h_i+\xi\epsilon_i(a_i+b_i)$. Each norm is $4\lambda\ne0$ and $\sum_i z_i=0$; also $\sum_i z_i^{-1}=0$ by conjugation and equal norm. The polynomial with roots $z_i$ is even (its first and third elementary symmetric sums vanish), so the roots are in opposite pairs, allowing multiplicities. In particular the horizontal residue lengths can be paired into opposite pairs, and the preceding vertical re-pairing applies. It preserves the actual ordinary total $H$. The four vertical chords then use residue rows $r,s,u,v$ with $Q(r,s)=Q(u,v)$, allowing a finite choice of signs and row order.

For the new $n^{6-O(\delta)}/P^3$ lower scale, one must not use the previous generic $n^5$ cost to remove $H=0$. Instead, at each good prime the number of ordered vertical chords on $A\cup(-A)$ is $O(n+W_p)$: cross-sign pairs use opposite residue classes and
$\sum_r m_r m_{-r}\le\sum_r m_r^2=n+W_p$ by Cauchy--Schwarz. Thus it is $O(n^{2+\delta}/P)$ under the original good-prime condition. At a fixed actual $H$ choose any two of the four vertical chords first, then one root; the remaining three signed roots are pinned by the same triple divisor identity. Eight-distinctness in absolute value guarantees its product is nonzero even over the signed input set. For $H=0$ sum this bound over the primes, obtaining $O_\eta(M^\eta n^{5+2\delta}/P)$. Compared with $n^{6-9\delta}/P^3$ this is negligible throughout $P\le n^{1/2-8\delta}$ after taking $\eta$ small and absorbing logarithms. For fixed $H\ne0$ only $O(1)$ primes arise, giving $O_\eta(M^\eta n^{5+2\delta}/P^2)$.

This does not bound generic nonzero $H$. A direct three-chord estimate on the new row-coupled stratum still costs $M^{o(1)}n^6/P^2$ across the prime range (one power of $P$ above the lower scale): there are $O(p^3)$ compatible row quadruples at fixed $p$, and three chosen chords in prescribed rows cost $O(B_0^6)$ before the last exact complement. Also the phase loss need not improve by simple pointwise scaling. At $\alpha=0$ and equal weights $B$ on all root residues, the complete norm cosine sum is $(p+O(1))B^2$ at $k=0$, but $O(\sqrt p B^2)$ for nonzero $k$ by the finite-field mixed Weil bound on $\sum_s\chi(4\lambda-3s^2)e_p(ks)$ (the forbidden zero lengths change it by $O(B^2)$). So the zero frequency can supply essentially all of the averaged fourth moment in this complete pointwise model, even with light root classes.
