# A08: two distinct depth-one Choudhry conics at one exact level still do not mix

Status: **PROVED exact finite cross-family audit; no asymptotic no-mixing theorem claimed.**

This is a direct test of the next A08 frontier after the single-family slope-fibre theorem: combine distinct two-anchor conics with the same exact level and see whether mixed four-root records create a superlinear fixed carry.

## 1. Two different coefficient families, one level

Take
\[
p=10711,\qquad K=1456,\qquad T=Kp=15595216.
\]
The prime \(p\equiv1\pmod3\) divides \(T\) exactly once. The two coefficient pairs are
\[
(P_1,Q_1,S_1)=(-1138,1142,4),\qquad
(P_2,Q_2,S_2)=(-157,269,112),
\]
and both satisfy
\[
P_i+Q_i=S_i,\qquad P_i^3+Q_i^3=T.
\]
For each pair use the full integer Choudhry family
\[
\begin{aligned}
x&=2Su^2+4Qu+Q,\\
y&=2Su^2-(P-3Q)u-P,\\
z&=2Su^2+(P+5Q)u-P+2Q,\\
w&=2Su^2+4Qu-P+2Q,
\end{aligned}
\qquad x^3-y^3-z^3+w^3=T.
\]

The two families have genuinely different \(S\), hence are not just the swap \(P\leftrightarrow Q\) of one conic.

## 2. Critical-height finite stress tests

For scale \(c\), use \(1\le u\le c\lfloor\sqrt{p/S_i}\rfloor\) in each family, then remove local generic failures and greedily thin conflicts in root cube-score residues or the designated active row.

| scale \(c\) | selected parameters | physical roots \(n\) | \(M/n^2\) | \(R_p(T)\) |
|---:|---:|---:|---:|---:|
| 3 | 132 | 528 | 3.1680 | 522 |
| 5 | 203 | 812 | 2.5624 | 788 |
| 10 | 318 | 1,272 | 2.6589 | 1,226 |
| 20 | 457 | 1,828 | 3.8874 | 1,688 |
| 40 | 576 | 2,304 | 8.0153 | 2,086 |

All physical roots are positive, distinct, and have globally distinct cube-score residues modulo \(p\). All tested A07 local invariants are nonzero modulo \(p\); the primitive gcds \(g,h\) are \(p\)-units, so the level remains at p-adic depth one after primitive reduction.

## 3. Exact pair-sum result: no mixed records

For every tested scale, the set of unordered pair sums
\[
\{x^3+y^3:x,y\in\mathcal A,\ x<y\}
\]
is exactly Sidon: all \(\binom n2\) pair sums are distinct.

More importantly, every pair of pair sums whose difference is \(T\) comes from the same single parameter \(u\) in one of the two original families:
- scale 3: 132 pair-pair records, zero mixed-family records;
- scale 40: 576 pair-pair records, zero mixed-family records.

Each pair-pair record gives four oriented physical witnesses. Thus the union of two distinct conics does not generate any new cross-family four-root relation at this level in the tested ranges. The number of fixed-\(T\) records remains linear in \(n\), and the maximum row multiplicity is at most 4 through scale 40.

This is a finite exact observation, not a theorem for all coefficient families or all parameter ranges.

## 4. Full exact carry and energy audit at scale 3

At scale 3:
\[
n=528,\qquad M=883198,\qquad M/n^2=3.1680369.
\]
The complete \(n(n-1)=278256\) ordered-chord scan gives:
- all \(p-1=10710\) nonzero score rows;
- exact row sizes \(10\)--\(45\);
- \(1,805,118\) nonzero exact carries;
- \(R_p(T)=R_p(-T)=522\);
- every other carry has support at most 8.

The exact reciprocal-row-normalized energy is
\[
\boxed{
\sum_{t\ne0}W_p(t)^2
=
\frac{1768887509250182664911881533420049505377}
{3341102715354856843877927508900297627402240000}
}
\]
and numerically
\[
5.294322443667555\times10^{-7}
=0.14759723881354153\,n^{-2}.
\]
Also
\[
W_p(T)=\frac{92048445365632388383}{1313015232631787151667200},
\qquad nW_p(T)=0.03701524395542438.
\]

For the 528 oriented witnesses, the A02 folding split is
\[
m=0:336,\qquad m=1:76,\qquad m=-1:116.
\]
The primitive gcd distributions are
\[
g:\ 4\mapsto524,\ 28\mapsto4,
\]
\[
h:\ 1\mapsto44,\ 4\mapsto280,\ 7\mapsto16,\ 13\mapsto16,\ 
28\mapsto112,\ 52\mapsto40,\ 364\mapsto20.
\]
All are units modulo \(p\), and every primitive determinant \(D=T/(gh)\) has \(v_p(D)=1\).

Regression:
experiments/a08_two_family_cross_record_audit.py

## 5. Updated frontier

The two-family experiment is a sharper negative control than the one-conic audit: it tests actual cross-family mixing, not just parameter variation within one conic.

Next, search for:
1. a same-level integer \(T\) with three or more genuinely distinct coefficient families \(P+Q=S\);
2. a union whose cube pair-sum set has controlled non-Sidon collisions and whose \(T\)-translate intersects it in superlinear size;
3. if these remain empty, a structural bound on the number of \(T\)-spaced pair sums in unions of \(M^{o(1)}\) Choudhry conics.

The fixed-\(T\) divisor argument already bounds the number of individual coefficient families by \(2\tau(|T|)\); it does not yet control mixed pair-pair records.