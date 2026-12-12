# A true cubic receiver for p-adic prefix containers, without a rank hypothesis

This is an unconditional **occupancy receiver** on genuine cubic values, not an extraction from the arbitrary scalar eighth-moment excess. A base-prime prefix condition is not equivalent to an integer GAP condition. The receiver instead uses actual Hensel information along the physical raw roots.

Take \(f\in\mathbb Z[X]\) of degree three with leading coefficient \(a\ne0\), and a good prime \(p>3\). In the simple-critical case exclude primes dividing \(a\) or the nonzero discriminant of \(f'\). In the double-critical case exclude the primes dividing the denominators and nonzero leading coefficient of the factorization \(f'(X)=3a(X-\delta)^2\); this is again a finite set depending only on \(f\). A critical root modulo \(p\) then lifts to an actual \(p\)-adic critical root \(\delta\in\mathbb Z_p\), simple or double as appropriate. The double root is rational. There are at most two such roots, and when two they have distinct residues modulo \(p\).

For an arbitrary set \(S\subset\mathbb Z\), depths \(j,k\ge0\) and a prescribed residue \(c\bmod p^j\), let
\[
       B_S(c,j,k)=
        \#\{s\bmod p^{j+k}:s\in S,\ s\equiv c\bmod p^j\}.
\]
At \(j=0\) this is just the number of distinct score readings modulo \(p^k\). Each regular raw root, defined by \(f'(x)\not\equiv0\bmod p\), has at most three raw lifts modulo \(p^k\) for any given score reading: fix its residue mod \(p\), then Hensel uniqueness, and use degree three over \(\mathbb F_p\). A true set \(X\subset[-M,M]\) with \(f(X)\subset S\) therefore satisfies
\[
   \#\{x\in X:\ f'(x)\not\equiv0\pmod p\}
      \le 3 B_S(0,0,k)(1+2M/p^k),\quad k\ge1.                      \tag{1}
\]
For a critical raw root, choose its true \(p\)-adic \(\delta\) and let \(s=v_p(x-\delta)\ge1\). Put \(d=2\) for a simple critical root and \(d=3\) for a double one. The expansion is
\[
    f(\delta+p^s y)=f(\delta)+p^{d s}G_s(y), \qquad y\in\mathbb Z_p^\times,
\]
where \(G_s(y)\equiv c_\delta y^d\bmod p\) with \(c_\delta\) a \(p\)-adic unit. Consequently \(G_s(y)=b\bmod p^k\) on units has at most \(d\) choices of \(y\bmod p^k\): degree \(d\) mod \(p\), and derivative nonzero on these units. The true \(x\)'s are accordingly in at most \(d\) residue classes modulo \(p^{s+k}\) for each chosen score continuation. Hence, uniformly in \(k\ge1\),
\[
  \#\{x\in X:v_p(x-\delta)=s\}
    \le d\, B_S(f(\delta)\bmod p^{d s},d s,k)\,(1+2M/p^{s+k}).     \tag{2}
\]
An integer \(x=\delta\), if present, costs one. All \(s>\log_p(2M+1)\) together also cost at most one per critical point, because they are in one raw \(p\)-adic class at the next integer depth and differences of two such \(x\)'s exceed the entire allowed real interval. Different branches and depths may select different \(k\).

For example if every prefix of \(S\) has \(\le C p^{\tau k}\) continuations after \(k\) more digits for some \(0<\tau<1\), choose \(k\) near \(\log_p(1+M/p^s)\). For fixed \(p\) equations (1)–(2), summed over \(s\) and at most two critical points, give \(\#X\ll_{f,p,\tau} C(M^\tau+1)\) by the geometric series. In particular the fixed base-eleven digit witness (where every prefix has at most \(2^k\) continuations) cannot be a cubic score alphabet of the size claimed by that obstruction; if \(p=11\) is a bad prime for a particular \(f\), fixed-depth \(p\)-adic normalization gives a version with \(f\)-dependent constants, or one may simply choose any good base \(p>8\) for the same digital construction. This observation makes no assertion for the randomized generator witness.

If applying (1) on an actual bank of polynomial-sized ordinary primes \(p\asymp P\), the number of original critical occurrences is small on a typical prime: off the at most two actual roots of \(f'(x)=0\), every fixed nonzero integer derivative at polynomial height has \(O(1)\) prime divisors in the bank. Thus its bank average count is \(\ll n\log P/P\) for a whole dyad. The exact same root set enters this average at every prime. For a critical shell \(M\asymp n^2\) and \(p\asymp n\), if one **actually supplies** a score host for \(n^{1-o(1)}\) real fourth roots with \(\ll n^{1-\eta}\) distinct readings mod \(p^2\) at a typical prime, (1) contradicts this. This residue count is required of the selected score host, not merely of an auxiliary finite character or a different rectangle.

A true four-root lag test may be transferred by fixing three actual raw heads; the changing integer offset and sign are automorphisms of the \(p\)-adic residue tree, preserving uniform prefix bounds and the overall count \(B_S(0,0,k)\). A one-primary conditioned occurrence law still loses the appropriate \(1/p\) in raw cardinality unless a separate same-stock argument removes it. The difficult unresolved step is to get the needed score compression at actual primal depth from the original arbitrary excess. Bounded fibers without compression, such as those in the generic noncubic witness, do not supply it.
