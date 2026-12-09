# A genuine middle-digit receiver for prime-power cubic phase carriers

**Unrestricted scalar cubic eighth moment OPEN.** This rules out an actual *unbalanced, growing-rank* rational digit carrier in the near-top band, including the rational-deck version of the abstract [low-doubling obstruction](support-scalar-high-set-filtered-flattening.md#4-small-doubling-alone-cannot-supply-the-required-fixed-rank-carrier). Unlike a bound using only the low digits or generic derivatives, it exploits a joint, compulsory middle-digit condition between the **actual score and its derivative at the same root**. This still does not assert that an arbitrary excessive high set has a prime-power rational deck.

Fix the depressed cubic \(P(x)=x^3+\kappa x\), a prime \(p\ge5\) with \(p\nmid\kappa\) if \(\kappa\ne0\), and a prime power \(L=p^m\), \(B=L^2\). The prime and \(m\) may vary. In the following asymptotic range,
\[
 \log\log M=o(\log L),\qquad \log L=o(\log M),\qquad
 M^{5/2+\varepsilon_0}\le q=B^d\le M^{C_0},
\]
where \(\varepsilon_0>0,C_0\) are fixed (we may shrink \(\varepsilon_0\) below \(1/10\)). For any unit multiplier \(\lambda\bmod q\), any translate \(c\), and any intervals \(I_i\subset\mathbf Z\) of at most \(L^{1+o(1)}\) consecutive integers, put
\[
 {\cal D}=c+\left\{\sum_{i=0}^{d-1}t_iB^i:t_i\in I_i\right\}\pmod q.
\]
There is a fixed \(c_1>0\) (depending on the height margin) such that
\[
              \#\{x\in[1,M]:\lambda P(x)\bmod q\in{\cal D}\}
                          \ll M^{1/2-c_1}.                    \tag{1}
\]
The interval widths and the base are uniform in the indicated subpower ranges; the displayed conclusion is for sufficiently large \(M\) for these ranges. All local arithmetic is in the one supplied \(q\), not averaged over rates or primes. Section 4 converts (1) into a direct high-amplitude real-circle exclusion.

## 1. The two simultaneous digit constraints on the actual low part

A mixed pattern means \(c+s_0+R\sum t_iB^i\) modulo \(R B^d\), with \(R=p^r\mid B\), at most \(R\) consecutive possibilities for \(s_0\), and at most \(H=K L\) consecutive integers for each \(t_i\), where \(K=L^{o(1)}\). Digits can be signed; distinct choices of any one digit have distinct residues at its place because its interval is shorter than the radix. Restricting a value to an additional fixed \(p^w\)-congruence and then dividing by \(p^w\) fixes the completely consumed digits, cuts a possible partial first digit into one interval after division, and leaves the higher complete \(B\)-digit intervals unchanged. Arbitrary translations are allowed before and after this operation. In particular the number of admissible residues modulo \(p^a\) within a pattern is at most \(p^{a/2}B^{O(1)}K^{O(1+a/\log_p B)}\) by counting the full blocks and at most two incomplete ones.

Use any integer cubic \(Q\) with derivative
\[
                     Q'(z)=c_0+p^w R_1(z),
\]
where the actual roots to count have \(Q'(z)\) and \(R_1'(z)\) units modulo \(p\). Their degrees are at most two and one respectively for \(R_1\) and its derivative. There is no coefficient bound needed for this local step. Multiply \(Q\) by an arbitrary unit if desired, and absorb the multiplier into \(c_0,R_1\). Suppose \(z\le Z\le RB^{j+\ell}\), with \(d\ge 2j\), \(j\to\infty\), and choose
\[
 \eta=1/40,\qquad
 \ell=\lfloor\eta\gamma j/8\rfloor,\qquad
 0<\gamma\le1/2 .
\]
Write \(e=\log_p B\), and choose \(0\le s<e\) so \(w+s+r=ev\) is a multiple of \(e\). Assume \(v\le(1-\gamma)j\). We prove
\[
 \#\{z\le Z:Q(z)\text{ in the mixed pattern and the two units live}\}
             \ll L^{j+\ell-c_\gamma j+o(j)}                      \tag{2}
\]
for a fixed \(c_\gamma>0\). Choosing \(j\) minimal for the above \(Z\) gives a power below \(Z^{1/2}\) at polynomial-sized \(Z\), since \(RB^{j+\ell}\ll B^{O(1)} Z\). The same proof works for integer intervals in \(z\) of length \(Z\), with at most two translations of the raw low-part convention.

For each exact \(a\in[0,RB^j)\), write the actual \(z=a+RB^j y\), \(0\le y<B^\ell\) (the endpoint costs one). The first \(j\) full score digits are determined by \(a\). If \(y,y'\) are both accepted at the same \(a\), then
\[
             (y-y')Q'(a)\bmod B^j
\]
lies in the signed difference digit box of width at most \(2H\) in each place. Indeed Taylor modulo \(R B^{2j}\) is linear in \(y\) with multiplier \(R B^j Q'(a)\), and the low score digits of both values are identical, so they cancel digit by digit, not just modulo the whole modulus. Also, for each \(a\) the number of admissible \(y\)'s is at most \(H^\ell\): keep just the first \(\ell\) full score digits after the low \(j\), and multiplication of \(y\bmod B^\ell\) by the actual unit \(Q'(a)\) is bijective.

Partition the \(y\)'s by their value modulo \(p^s\). For two distinct \(y,y'\) in a common residue write the true difference \(h=y-y'=p^s B^u b\) with \(u\) maximal and \(b\not\equiv0\bmod B\). Thus \(0\le u<\ell\), \(h\ne0\), and \(|h|<B^\ell\). The first \(u\) signed score-difference digits are zero, since they represent a multiple of \(B^u\) with each signed digit strictly between \(-B/2\) and \(B/2\). Divide by \(B^u\), subtract the *known* residue offset \(p^s b c_0\), and divide the resulting pattern by \(p^{s+w}\). The outcome is a true mixed digit condition for \(bR_1(a)\), with initial radix \(R\) and \(j-u-v\) full blocks. Indeed \(e(j-u)-(s+w)=r+ e(j-u-v)\), so the derivative condition and the original \(Q(a)\) condition have **the same digit boundaries**. If \(R=B\), treat the first resulting full block as the initial radix; this is already charged in \(v\). Prefixes forced by the subtraction are read from actual digits via the division observation, not treated as independent random residues.

## 2. A forced good slope, and the quantitative count

Call a slope \(\lambda_0\bmod B\) bad if the lattice \(z_2=\lambda_0 z_1\bmod B\) has a nonzero vector with \(\max(|z_1|,|z_2|)\le L^\eta\). There are \(O(L^{3\eta})\) bad slopes: \(z_1\ne0\), there are \(O(L^{2\eta})\) candidate short vectors, and a prescribed pair permits at most \(\gcd(z_1,B)\le L^\eta\) slopes. This bound does **not** assume \(B\) squarefree or \(z_1\) a unit.

For an actual \(a\), the slope of the two output digit functions at a higher digit of \(a\) is
\[
                  b\,R_1'(a)/Q'(a)\pmod B .                    \tag{3}
\]
If every normalized difference of admissible \(y\)'s within every \(p^s\) class has bad (3), the radix tree of that class has at most \(1+O(L^{3\eta})\) children at each level: fix one child, take one actual \(y\) in each other child, and the normalized different \(b\bmod B\) yield different slopes because \(R_1'/Q'\) is a unit. The tree depth is at most \(\ell\) for \((y-y_0)/p^s\). Across all \(p^s\le B\) classes this costs at most \(L^{2+(3\eta+o(1))\ell}\) choices of \(y\). The number of low \(a\)'s satisfying the first \(j\) full digits is at most \(RB H^{j-1}\le L^{j+O(1)+o(j)}\): expose the initial radix and first full digit of \(a\), and afterward use the actual unit derivative. Thus this poor branch saves a fixed multiple of \(\ell\) in the exponent of \(L\), compared with \(L^{j+\ell}\).

Otherwise choose one genuine difference \(h\) with good slope (3) and count all such \(a\) for that fixed \(h\); we can sum over all \(0<|h|<B^\ell\). Expose \(a\bmod R B\). At each subsequent common full digit, write \(a=a_i+R B^i z_i\) with the lower prefix fixed and \(i\ge1\). Both polynomial output digits, after removal of their already fixed lower pieces, are affine in \(z_i\bmod B\), since \((RB^i)^2\) is divisible by \(RB^{i+1}\). The first coefficient \(Q'(a_i)\) is a unit and the slope of the two output digits is (3). It is unchanged at later digits because \(a_i\equiv a\bmod B\).

A good affine modular line meets the width-\(O(H)\) digit square at most \(O((K+1)^3 L^{1-\eta})\) times. Lift the chosen two consecutive intervals to the plane (no issue at the residue wrap). If there are at least two points, a shortest homogeneous lattice vector has length between \(L^\eta\) and \(O(H)\). It is primitive in this lattice of determinant \(B\); the perpendicular spacing of its parallel rows is \(B/|v_1|\). The square intersects \(O(1+H|v_1|/B)=O(1+K^2)\) rows and each has at most \(O(1+H/|v_1|)\) points. This proves the saving without a generic bound for random slopes. The unconstrained later digits of \(a\) still have at most \(H\) possibilities. Thus for fixed \(h\)
\[
 \#a\ll L^{j+O(1)-\eta(j-v-u-1)+o(j)}.
\]
Now multiply by \(O(B^\ell)=O(L^{2\ell})\) choices of \(h\) and by \(H^\ell\) admissible \(y\)'s per \(a\). Since \(v\le(1-\gamma)j\), \(u<\ell\), and \(2\ell\le\eta\gamma j/4\), the result is \(\ll L^{j+\ell-c_\gamma j+o(j)}\). This proves (2), including the original congruences and the genuine pairing of the output digits.

## 3. Applying the receiver to all actual roots at a good prime

Take \(p\)-unit roots first. If \(P'\) is a unit, then \(P''(x)=6x\) is a unit too; (2) applies with \(w=0\). If \(P'\) is not a unit, necessarily \(\kappa\ne0\). There are at most two simple critical roots \(\xi\) in \(\mathbf Z_p\). For the actual finite valuation \(\nu=v_p(P'(x))=v_p(x-\xi)\), choose integer \(a_\nu\equiv\xi\bmod p^\nu\), \(0\le a_\nu<p^\nu\), and put \(x=a_\nu+p^\nu z\). After fixed translation and division by \(p^{2\nu}\) the normalized polynomial is
\[
 Q(z)=(P'(a_\nu)/p^\nu)z+3a_\nu z^2+p^\nu z^3 .
\]
Here \(Q'(z)=P'(x)/p^\nu\) and \(Q''(z)=6x\) are units. The pattern-division rule supplies a mixed initial \(R\). With \(Z\ll 1+M/p^\nu\), the available normalized modulus \(q/p^{2\nu}\) is larger than \(Z^2\) by a fixed polynomial factor when \(Z\) grows with a fixed exponent of \(M\). Apply (2) with \(w=0\). Exact critical integer roots are bounded. All \(\nu\ge(\frac12+\varepsilon_0/4)\log_p M\) cost trivially \(O(1+M^{1/2-\varepsilon_0/4})\) per critical root by a single fixed raw congruence.

For pure cubes and \(p^\nu\parallel x\), \(x=p^\nu z\) gives \(Q(z)=z^3\) after division by \(p^{3\nu}\), with both derivatives units at \(z\). If \(\nu\le(\frac12+\varepsilon_0/4)\log_p M\), the available normalized modulus \(q/p^{3\nu}\) exceeds \((M/p^\nu)^2\) by a fixed power, because \(q/(p^\nu M^2)\ge M^{3\varepsilon_0/4}\). This supplies \(d\ge2j\) in the mixed pattern (rounding the blocks costs \(B^{O(1)}=M^{o(1)}\)). The large valuation tail lies in one raw congruence and is paid as above.

It remains to consider \(\kappa\ne0\) and \(p^\nu\parallel x\) with \(\nu\ge1\). After division by \(p^\nu\) the normalized polynomial is
\[
 Q(z)=\kappa z+p^{2\nu}z^3,\qquad Q'(z)=\kappa+p^{2\nu}R_1(z),\quad R_1(z)=3z² .
\]
Both required units are live. For \(\nu\le(7/25)\log_p M\), choose a small fixed \(\gamma\), say \(1/10\). Relative to \(\log_B Z\) with \(Z=M/p^\nu\), the extra block loss \(v\) is at most \(\{(14/25)/(18/25)+o(1)\}\log_B Z\), so \(v\le(1-\gamma)j\). The actual modulus \(q/p^\nu\) is more than sufficient; apply (2). For \(\nu>(7/25)\log_p M\), use the first \(a=\min(2\nu,\lceil\log_p(1+M/p^\nu)\rceil)\) digits instead. On them \(Q(z)\equiv\kappa z\bmod p^a\), a unit linear map. The pattern admits \(p^{a/2}M^{o(1)}\) values, so at most
\[
 M^{o(1)}p^{a/2}(1+(M/p^\nu)/p^a)
\]
actual roots. If \(a=2\nu\) before the length cutoff, this is \(M^{o(1)}(p^\nu+M/p^{2\nu})\ll M^{11/25+o(1)}\) since \(p^\nu\le M^{1/3+o(1)}\). Otherwise it is at most \((M/p^\nu)^{1/2}M^{o(1)}\ll M^{9/25+o(1)}\). Sum \(O(\log M)\) valuation classes. With all finitely many margins reduced as necessary this proves (1).

For a fixed general integral cubic one may first use the usual integer depression \(z=3a x+b\) and the score scale \(27a^2\); at primes not dividing that fixed scale, this only changes the unit multiplier, translation and a fixed height constant. The finitely many roots outside the chosen positive monotone tail can be removed or reflected in the depressed polynomial. No uniform claim is made at the finitely many bad characteristics or scales.

## 4. Actual real phase exclusion, including the rational unbalanced model

Let \(M\asymp n^2\), \(|A|=n\), and use arbitrary fixed \(|w_x|\le1\). In the above good prime-power range let the actual real carrier be
\[
 {\cal U}=\bigcup_{v\in{\cal C}}\left(\beta+\lambda v/q+I\right),\qquad
 {\cal C}=\left\{\sum_{i=0}^{d-1}x_iB^i:0\le x_i<L\right\},\quad |I|\le 1/q.
\]
The carrier has genuine disjoint cells (up to endpoints) because \(\lambda\) is a unit. If a fraction \(n^{-o(1)}\) of it lay at \(|F|\ge V=n^{1-o(1)}\) in the same scalar sum, averaging over the **one common real offset** in \(I\) would give the same relative density of actual high grid samples. Use the positive short pad of [growing-rank Parseval](support-growing-rank-cubic-carrier-one-parameter-parseval.md#1-a-short-pad-gives-many-actual-polynomial-differences): order \(s\gg d+\log(n/(V\sqrt\vartheta))\), tail width \(W\asymp s\). Here \(d=o(\log n)\), \(W=L^{o(1)}\), and the true score-difference test retains \(n^{2-o(1)}\) pairs after the actual diagonal and tail charges. The test is
\[
               \|\lambda(P(x)-P(y))/B^i\|\le W/L
                         \quad(1\le i\le d).
\]
For each \(i\) its centered residue \(r_i\) has absolute value \(\le (W/L)B^i\). Put \(r_0=0\) and \(t_i=(r_i-r_{i-1})/B^{i-1}\), so \(|t_i|\le 2WL\), and these \(t_i\)'s express the same actual score difference mod \(q\). Fix one actual \(y\) among the retained pairs. At least \(n^{1-o(1)}\) actual \(x\)'s then lie in a translate of that balanced digit box, contradicting (1). In fact any fixed small power losses in \(V/n\) and \(\vartheta\) within the margin of (1) work as well.

This is a working receiver for a very *unbalanced* growing-rank model, without either geometric balancing or a fixed-rank deduction from small doubling. It does not establish that all high sets are of this rational prime-power form, nor pay the whole middle range around \(n^{3/4}\).

The [regression](../experiments/physical_prime_power_middle_digit_cubic_receiver.py) checks exact carry-prefix projection, normalized derivative slots, affine-line lattice counts and the raw-valuation formulas on small actual examples. It does not stand in for the asymptotic proof.
