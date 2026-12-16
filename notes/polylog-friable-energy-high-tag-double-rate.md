# High future divisors: actual mixed-level double-rate decoding

2026-12-16 UTC. Exact same-word decoder and native moments near
the top label height. Neither a signed upper for the original
stock nor the main proof.

## 1. Exact decoder, including zero leading digits

Write the actual marked rectangle as
\[
(a,b,c,x)=(x+nj,b,b+nj,x),\quad x=pd,\quad0<|j|\le U=\lfloor T/n\rfloor .
\]
For a squarefree true future label \(n\), all four roots are
units modulo \(n\). At each \(q\mid n\) read the actual ratios
\(a/x,c/b\bmod q^3\). Subtract 1, divide by \(q\) in the local
residue, and multiply by the inverse of \(n/q\bmod q^2\).
This reads \(j/x,j/b\bmod q^2\) on the same true word. CRT
gives \(L_1,L_2\bmod n^2\). No unrelated modulus is substituted.

Let \(g_1=(a,x),g_2=(c,b)\), prime to \(n\) and dividing \(j\).
The rational reductions \(j/x=(j/g_1)/(x/g_1)\) and
\(j/b=(j/g_2)/(b/g_2)\) are primitive. The read-outs have
the same directly known exact loss
\[
B=(n^2,L_1)=(n^2,L_2)=(n^2,j),\qquad C=n^2/B.
\]
Now \(L_1/B\) is a unit modulo \(C\) reading the rational
\((j/(g_1 B))/(x/g_1)\), of numerator bound \(U/B\) and
denominator bound \(T\); likewise for the other side.
If \(n^2>2UT\), then \(C>2(U/B)T\), so two different
reduced candidates would have a nonzero cross determinant
of absolute size less than its divisor \(C\). Both rational
readings are therefore uniquely determined. This applies
whenever \(n=T^{\nu+o(1)}\) with \(\nu>2/3\).
A leading digit may vanish and even one whole local
rate may be zero: the actual divisor \(B\) accounts for
it and the numerator bound shrinks with the modulus.

If \(g_0=(g_1,g_2)\) is the actual common four-root gcd,
\(\operatorname{lcm}(|j|/g_1,|j|/g_2)=|j|/g_0\).
The reconstructed signs and this exact lcm recover
both genuine primitive pairs scaled to the word divided
by \(g_0\). On a primitive word no unknown factor remains.

The genuinely primitive subbank version keeps only
\(D=\prod_{q\mid n,q\nmid j}q\ge n/U\), with all
local rates units. Its modulus is \(D^2\) and its
numerator bound \(U\), sufficing for \(\nu>4/5\).
The full mixed-level construction is stronger, but a
receiver requiring primitive weights at the same local
depth everywhere must handle the effective conductor
\(C\) with its differing prime exponents.

## 2. Native complete characters, incomplete smooth stock

Fix actual \(n,j\) and a genuine literal word substock \(W\)
at that gap, \(N=|W|\), with rates
\(R_1=(j/B)x^{-1}, R_2=(j/B)b^{-1}\bmod C\).
For independent uniform complete character choices modulo \(C\),
and fixed \(s\ge1\),
\[
 \mathbb E_{\chi_1,\chi_2}
 \left|\sum_{w\in W}\chi_1(R_1)\chi_2(R_2)\right|^{2s}
 \ll T^{o(1)}N^s(1+T^s/C)^{2/3}.                               \tag{2}
\]
Fix the first \(s\) actual words in the complete orthogonality
condition. The two rate products prescribe the residues of the
two true physical products of \(s\) smooth \(x\)'s and smooth
\(b\)'s. Each product has height at most \(T^s\) and the
smooth AP upper gives at most \(T^{o(1)}(1+T^s/C)^{1/3}\)
candidates. Factoring either genuine product costs divisor-many
possibilities and the common \(nj\) forces the remaining roots.
This does not complete the actual weights. A single-role moment
has \(1/3\) in place of \(2/3\). At \(s=2\), (2) loses at most
\(T^{2(1-\nu)+o(1)}\) beyond \(N^2\). If \(j\) varies but the
actual \(B\) is fixed, selecting the \(s\) target \(j/B\) values
costs an additional \(O_s((1+U/B)^s)\), once jointly rather
than for each side. Restricting the mean to a prescribed
character set of relative density \(\rho\) costs at most
\(\rho^{-1}\) in the mean absolute moment. No common signed
lower on those characters has been obtained. The
[older fixed real ratio moments](polylog-friable-energy-fixed-gap-ratio-moments.md)
are a different comparison.

## 3. A conditional genuine high-label line and rate spread

In a common dyadic root window suppose such tagged words
at label size \(n=T^{\nu+o(1)}\) carry \(T^{\beta-o(1)}\).
There are at most \(T^{\nu/3+o(1)}\) label choices and
\(T^{1-\nu+o(1)}\) quotients \(j\); the tag weight is
\(T^{\nu(1-\beta)+o(1)}\). With \(p\) fixed at subpower cost,
some actual \((n,j)\) then has product of its old and mixed
pair row sizes at least \(T^{\beta-1+\nu(\beta-1/3)-o(1)}\).
At least one genuine pair row has half this exponent.
Choose its actual gcd \(g\mid j\) at divisor cost and divide
it away. Extract in each remaining primitive root a real
short factor \(u_i\asymp U/g\) up to a factor \(y\), leaving
a smooth \(v_i\) of size \(n\) up to subpowers. Choosing both
short factors costs at most \(T^{2(1-\nu)/3+o(1)}\).
A fixed short tuple thus gives one real affine line
\(u_1v_1-u_2v_2=nj/g\) with at least
\[
 T^{\{\beta-1+\nu(\beta-1/3)\}/2-2(1-\nu)/3-o(1)}
\]
points, polynomial for \(\nu>(7/3-\beta)/(1+\beta)\),
approaching \(19/21\) near the endpoint.

Those points cannot all occupy one live rate class.
The short \(u_i\) are coprime. The line fixes \(v_2\bmod u_1\).
On the actual subbank \(D\) one has \(D\ge ng/|j|\); a
fixed first-level rate fixes \(v_2\bmod D\), independently
of \(u_1\). The real \(v_2\ll n\) window and \(u_1D\gg n\)
give at most a constant number of physical points on that
rate (subpower for subpower-width bins). This yields many
distinct live rates, not a same-rate diagonal. It does not
assert that both sides of the original pair product have
separately large stabilized rows. The known genuine
fixed-affine bound does not exclude the required count.

## 4. A stronger synthetic fixed-quotient obstruction

Choose a true future squarefree \(n=T^{\nu+o(1)}\), \(j=1\)
and four mutually coprime genuine short marks
\(u_X,u_A,u_B,u_C\asymp U=T/n\).
Choose disjoint sets of top old primes with products below
the desired height, then adjust each by powers of one of
four different small old primes to a fixed height ratio.
The \(x\) mark includes sole \(p\) times its old mark of
size \(U/p\). Set \(a=x+n\) and make \(x\) vary by the
actual CRT \(x=0\bmod u_X,\ x=-n\bmod u_A\) within a
short band near \(0.65T\), with step \(M_X=p u_Xu_A\)
fixing the sole \(p\)-factor. Set \(c=b+n\) with the
analogous old marks on a band near \(0.8T\), of step
\(M_W=u_Bu_C\). Select base-8 digit index stocks of sizes
\((T/M_X)^{1/3+o(1)}\), \((T/M_W)^{1/3+o(1)}\).
Randomizing anchors within their progression shifts lets
us delete \(o(1)\) invalid digits: each future prime
forbids one residue and the sum of their reciprocals
is \(o(1)\) in the top bank; the old \(b,c\) must also
avoid \(p\). This makes the pair gcds one, since they
divide \(n\) and the endpoints are units there.
For an even analogue use gap \(2n\) and doubled steps,
then divide by the common factor 2.

The old stock is precisely the \(x/p\) values and the
\(a,b,c\) values, so inserting \(p\) adds exactly the
intended new roots up to height \(T\). The \(x\) stock
is injective modulo \(n\): its step is a unit and index
width \(T/M_X<n\). Every true word made from \(x,b\) is
therefore a singleton in both mixed orientations, despite
all having the same actual \(j\). Its late factors
\(v_i=\text{root}/u_i\asymp n\) satisfy AP caps by their
digit construction and are also injective modulo \(n\)
within each role. The tagged size is
\(T^{(4\nu-2)/3+\nu(1-\beta)+o(1)}\), above \(T^\beta\)
for \(\nu>(\beta+2/3)/(7/3-\beta)\), tending to \(17/19\).
The full late smoothness is not asserted. Even ideal
single-residue occupancy combined with a genuine short
quotient, complete short-factor scale and the real
two-rate decoder does not pay this model.

The construction retains a height-extremizing prefix:
its late digit width is \(\asymp p\) times the first.
The full digit energy has exponent \(\gamma=\log_8 6>\beta\),
which dominates the short \(x/p\) stock even after its
factor \(p^\beta\) in the height-normalized energy.
The \(L^4\) triangle inequality puts a maximizing prefix
inside the late band. Missing \(b+n\) partners occur in
a strip of width \(n\) at its end; covering it by at most
two aligned base-8 blocks bounds its energy by
\(O((1+n/M_W)^\gamma)\), negligible compared with the
full digit energy. Removing \(o(1)\) of digits also costs
\(o(1)\) of full energy because each fixed endpoint has
at most \(3^r\) completions in the full \(r\)-digit stock.
The triangle and that endpoint bound show a constant
fraction of complete partners at the extremizing prefix.
This is not a counterexample to the original smooth problem.

## 5. Exact integer replay

[Source 5940feaa](https://github.com/Su-long-ai/math/commit/5940feaa30fd113a0414544691326372ed8771a7)
and [49713006672](https://github.com/Su-long-ai/math/actions/runs/49713006672/job/153137840671)
read each literal \(q^3\) ratio of the 580 and 149 original
dual-singleton words in two legal product cases. The first
case has 40 alias observations of different normalized words
under its \(q^2\) comparison. The [mixed-level source 43376a6a](https://github.com/Su-long-ai/math/commit/43376a6ab3504c290556f0d28deea5930d6dfed9)
and [49713651565](https://github.com/Su-long-ai/math/actions/runs/49713651565/job/153140008381)
also check five genuine words at \(T=1048576,p=19\),
\(n=23\cdot29\cdot31,j=23\) with \(B>1\); the unit subbank
is too small for the previous threshold on them. A separate
synthetic arithmetic test checks one local fully zero rate.
Main pins that bank and independently replays each complete
same-\(j\) moment from physical product residues. These are
exact identity checks, not proof of an exponent.
