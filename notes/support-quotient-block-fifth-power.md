# A root-scale quotient-block test that directly pays the original cubic eighth count

Let $f$ be the original fixed integer cubic, $A\subset[-M,M]$ the actual input, $n=|A|$, and $T(A)=\int_{\mathbb T}|\sum_{x\in A}e(\theta f(x))|^8d\theta$. For any single integer $q\ge1$, partition by **actual cubic score residue**:
$$
 B_r=\{x\in A:f(x)\equiv r\pmod q\},\qquad
 b_r=|B_r|,\qquad
 a_r=(b_r^4|B_r-B_r|)^{1/8}.
$$
Set $a_r=0$ for empty blocks, and write $a^{*4}$ for fourfold **unnormalized** convolution on $\mathbb Z/q$. Then
$$
 T(A)\ll_{f,\epsilon}M^\epsilon\sum_{v\bmod q}|a^{*4}(v)|^2. \tag{1}
$$
Thus the test $\sum_v|a^{*4}(v)|^2\le n^5 M^{o(1)}$ certifies the fifth-power upper for this **original** A. It needs only ordinary gap sizes **within** residue blocks and a cyclic convolution of length q, not the cubic integer eighth count. The weights can be rounded up separately to powers of two with a factor at most $2^8$; one may also upper bound each ordinary gap size by twice its enclosing raw progression's length. The useful case here is $q\asymp n$; taking a modulus larger than the score range need not simplify the input.

**Proof and physical weighting.** Put $F_r(\theta)=\sum_{x\in B_r}e(\theta f(x))$. Translation by $u/q$ multiplies $F_r$ by $e(ur/q)$ exactly. Expand the translated eighth moment and average u. The eight block labels survive precisely when the four-label sums on the two sides are congruent. The absolute integral for each such list is at most the product of the eight corresponding $L^8$ norms by Hölder. In fact each integral counts native exact score equations with their original multiplicities; there is no independent-octet substitution. Therefore $T(A)\le\sum_v|((\|F_\bullet\|_8)^{*4})(v)|^2$.

Apply the [previous full ordinary-gap estimate](https://github.com/Su-long-ai/math/blob/363f40dfd45da8c95f867a9afa810f33eb312f84/notes/original-hereditary-raw-energy-diffusion.md) to each actual subpalette $B_r$, uniformly in q and r. For clarity, at $f(X)=AX^3+BX^2+CX+D$, two true chords of the same raw gap h give difference
$$
 f(x)-f(x-h)-f(z)+f(z-h)=h(x-z)[3A(x+z-h)+2B].
$$
At a nonzero frequency the three nonzero factors divide it and determine x,z,h with $M^{o(1)}$ ambiguity. At zero the cases $h=0,x=z,3A(x+z-h)+2B=0$ each take $O(b_r^2)$ actual choices. The scalar fourth moment is $O(M^\epsilon b_r^2)$: a nonzero chord score determines its raw gap by divisors, then its first root by a genuine quadratic, and at zero use only the bounded degree of f. Cauchy over the ordinary gaps in $|F_r|^2$, followed by nonnegative Fourier coefficient summation against $|F_r|^4$, gives $\|F_r\|_8^8\ll M^\epsilon b_r^4|B_r-B_r|$, including the zero term. This proves (1).

**Equal-block test.** Suppose $K$ residue labels are occupied, $b_r\asymp b$ and $|B_r-B_r|\le Jb$ on these blocks. For the occupied residue set $R$ it suffices that its ordinary additive eight-element count in the cyclic group satisfy $E_8^{(q)}(R)\le LK^5$. Indeed (1) then gives $T(A)\ll LJn^5 M^\epsilon$. A $B_4$ residue set gives $E_8^{(q)}(R)\le24K^4$, but that injectivity condition is not necessary. The principal contribution $K^8/q$ to $E_8^{(q)}(R)$ shows that $q\gtrsim K^3/L$ is necessary for this equal-block test.

**True polynomial-height examples with quadratic raw difference set.** Fix k large and a good prime $q\asymp k^3$ (characteristic $>4$, leading coefficient nonzero). Take k independent uniform raw residues $r_i$, and let $s_i=f(r_i)\bmod q$. The chance of any equal s-labels is $O(k^2/q)$ by the cubic fiber bound. Among ordered four-by-four index equations the identical-multiset ones contribute at most $24k^4$. In every other equation some coefficient of $f(r_i)$ is a nonzero integer in $[-4,4]$; fixing the other independent residues leaves at most three values of that $r_i$. The expected total is $O(k^4+k^8/q)=O(k^5)$. Markov and the small repeated-label probability give actual choices with distinct s-labels and $E_8^{(q)}(\{s_i\})=O(k^5)$.

Lift these very residues by true raw progressions, with $b=k^2$, $J_i=2kb+i$, $c_i=4k^2i+i^2$ and $H=10b\max_i J_i+10$:
$$
 B_{s_i}=\{r_i+q(Hc_i+J_i m):1\le m\le b\}.
$$
Use $r_i\in[0,q)$ and let A be their union. Then $n=kb=k^3\asymp q$, the genuine residue blocks have ordinary difference sets of size $2b-1$, and the height is $O(k^{11})=O(n^{11/3})$. The nonzero ordered center differences $c_i-c_j$ are all distinct: the leading term $4k^2(i-j)$ first identifies $i-j$, then the remaining $(i-j)(i+j)$ gives the pair. The spacing H separates ordered cross-block difference ranges since every offset after dividing by q has magnitude $\le b\max J_i+1$. Finally within each fixed ordered pair $i\ne j$ all $b^2$ differences are distinct: $\gcd(J_i,J_j)\le |i-j|< k$ and both quotients by this gcd exceed b. Therefore $|A-A|\ge k(k-1)b^2\asymp n^2$. The old full-gap upper on this A gives only the sixth-power scale; (1) gives the fifth power. No complete $B_4$ labeling is needed.

[Integer regression](https://github.com/Su-long-ai/math/blob/1301b8f2ebce5a5255b4f5a833a35a64cf92346e/experiments/support-quotient-block-fifth-power.js): 212 exact global versus weighted quotient inequalities for assorted integer cubics and moduli (including composite moduli and small degeneracies), and 22 actual broad cross-gap constructions. Nineteen of the latter have genuine different-multiset residue collisions. The test uses exact sum histograms and rounded-up local eighth roots; the asymptotic local divisor estimate does not come from the finite data.

**Scope.** Nothing proves that an arbitrary hypothetical hereditary excess has such a q. In particular at root scale with essentially n different score classes even the principal-mode test need not pass. This is an additive/divisibility cutoff on the original input, not a signed variance lower or a replacement of genuine early-Q weights by uniform quotient rows.
