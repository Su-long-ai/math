# Near-fifth genuine cube energy does not force a few short root progressions

This is a structural boundary suggested by [the finite exact energy experiment](../experiments/adversarial_cubic_eighth_energy.cpp), not an assertion about maximizing sets. For every fixed $C>0$ there are sets $A\subset[1,M]$ with $n=|A|\asymp\sqrt M$ such that:

* the **eight-distinct** ordered cube collision count is at least $n^{5-o(1)}$;
* any union of $(\log n)^C$ ordinary arithmetic progressions of at most $Cn$ terms each contains only $o(n)$ roots of $A$.

One can arrange $\gcd(A)=1$ and $|2A-2A|\gg n^{8/5}$ if desired. The result does not refute covers by progressions with $n^{1+o(1)}$ terms, or an inverse theorem triggered by a fixed fraction of the true energy maximum.

## Proof

By [Behrend](https://pmc.ncbi.nlm.nih.gov/articles/PMC1078964/), there are ordinary three-term-AP-free sets $B\subset[1,L]$ of size $m=L^{1-o(1)}$ as $L\to\infty$. Four positive cubes on this interval have at most $4L^3$ possible sums. Cauchy--Schwarz therefore gives the total eighth collision count of $B$ at least
\[
               m^8/(4L^3)=L^{5-o(1)} .
\]
This includes repeated-root tuples, so remove them explicitly. Let $F(\alpha)=\sum_{a\in[1,L]}e(\alpha a^3)$. The nonzero two-cube difference factorization gives $\int|F|^4\ll_\eta L^{2+\eta}$ (the common-zero differences cost $L^2$). [Hughes--Wooley, Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) gives $\int|F|^8\ll_\eta L^{5+\eta}$. Thus $\int|F|^6\ll_\eta L^{7/2+\eta}$ by Cauchy--Schwarz.

If two specified opposite-side slots are equal, cancelling them leaves at most $L\int|F|^6$ solutions. If two specified same-side slots are equal, orthogonality bounds the count by
\[
           \int |F(2\alpha)|\,|F(\alpha)|^6 d\alpha
                    \le L\int|F|^6 .
\]
Sum over the finitely many pairs. The whole repeated-root portion is $O_\eta(L^{9/2+\eta})$, smaller than the lower bound above for a sufficiently small fixed $\eta$. The eight-distinct count is consequently $m^{5-o(1)}$.

Put $d=\lfloor m^2/\max B\rfloor$ and take the dilated core $dB$, of actual maximum $M\asymp m^2$. Dilation preserves ordinary AP-freeness and every exact cube equality. To obtain the optional gcd and expansion conditions, add the root $1$ and an ordinary integer Sidon set of size $\asymp m^{4/5}$ inside $[1,M]$. For instance for odd prime $q\asymp m^{4/5}$ the set $\{1+2qi+(i^2\bmod q):0\le i<q\}$ is Sidon, by recovering the sum of indices before the sum of their squares. Its pair sums already supply $\gg m^{8/5}$ distinct values in a translate inside $2A-2A$. This padding has size $o(m)$ and cannot decrease true collisions. Thus $n\asymp\sqrt M$ and the lower bound is still $n^{5-o(1)}$.

For any ordinary AP with at most $Cn$ terms, the set of indices occupied by $dB$ is AP-free in $[1,\lfloor Cn\rfloor]$. By [Kelley--Meka](https://arxiv.org/abs/2302.05537) it has size at most $O_C(n\exp(-c_C(\log n)^\beta))$ for absolute $\beta>0$. A union of $(\log n)^C$ such APs therefore covers $o(n)$ roots of $dB$, and the optional padding still contributes only $o(n)$ more.

## Numerical comparison and scope

At $n=32$ the scaled interval has $9{,}301{,}248$ eight-distinct collisions. An annealed set with no complete AP of length five had $1{,}965{,}312$, but one AP of at most $2n$ terms covered 31 of its roots. An enforced cap of 18 roots in one such AP left a best sampled count of $565{,}632$, with two such APs still covering 29 roots. Thus the small-scale search alone favours dense, possibly gapped AP covers. The asymptotic construction above separates having the target **exponent** from having such a cover with a constant-factor term bound; its entire core still lies in just one AP of $n^{1+o(1)}$ terms and can be truncated/normalized using its common scale. It does not certify the distribution of full-length chords in the surviving eighth collisions or override the generic residual requirements.
