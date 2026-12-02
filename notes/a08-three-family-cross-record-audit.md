# A08: three distinct depth-one Choudhry conics at one exact level still do not mix

Status: **PROVED exact finite cross-family audit; no asymptotic no-mixing theorem claimed.**

This advances the previous two-family test: three genuinely different coefficient families now share one exact nonzero level.

## 1. Three families, one depth-one level

Take
\[
p=2053,\qquad K=559=13\cdot43,\qquad T=Kp=1147627.
\]
The prime \(p\equiv1\pmod3\) divides \(T\) exactly once. Three distinct coefficient pairs are
\[
(P,Q,S)=(-618,619,1),\quad(-165,178,13),\quad(-72,115,43),
\]
and each satisfies
\[
P+Q=S,\qquad P^3+Q^3=T.
\]
For each family use the exact two-anchor roots
\[
\begin{aligned}
x&=2Su^2+4Qu+Q,\\
y&=2Su^2-(P-3Q)u-P,\\
z&=2Su^2+(P+5Q)u-P+2Q,\\
w&=2Su^2+4Qu-P+2Q,
\end{aligned}
\qquad x^3-y^3-z^3+w^3=T.
\]

## 2. Exact pair-sum audit

At scale \(c\), take \(1\le u\le c\lfloor\sqrt{p/S}\rfloor\) in each family. Remove local generic failures and within-record cube-score collisions, then deterministically thin conflicts between different parameter records.

| scale \(c\) | raw parameters | selected | physical roots \(n\) | \(M/n^2\) | \(R_p(T)\) |
|---:|---:|---:|---:|---:|---:|
| 3 | 189 | 77 | 308 | 3.7703 | 286 |
| 5 | 312 | 94 | 376 | 4.6476 | 360 |
| 10 | 627 | 119 | 476 | 6.5460 | 422 |
| 20 | 1,252 | 129 | 516 | 14.3957 | 458 |
| 40 | 2,503 | 142 | 568 | 28.3252 | 500 |

For every scale:
- all physical roots are distinct and positive;
- cube-score residues are globally injective modulo \(p\);
- all checked A07 local generic quantities are nonzero;
- the primitive gcds \(g,h\) are p-units, so \(v_p(D)=1\) remains true after primitive reduction;
- all \(\binom n2\) unordered cube pair sums are distinct;
- exactly one pair-pair record per retained parameter has difference \(T\);
- there are zero mixed-family records.

Thus even a union of three distinct conics produces no new cross-family four-root relation in the tested ranges. The fixed-\(T\) support remains linear, and the maximum row multiplicity is at most 3.

## 3. Full exact carry and energy audit at scale 3

At scale 3:
\[
n=308,\qquad M=357666,\qquad M/n^2=3.7703027492.
\]
The complete \(n(n-1)=94556\) ordered-chord scan gives:
- all \(p-1=2052\) nonzero score rows;
- exact row sizes \(28\)--\(70\);
- \(1,090,128\) nonzero exact carries;
- \(R_p(T)=R_p(-T)=286\);
- every other carry has support at most 8.

The exact reciprocal-row-normalized energy is
\[
\boxed{
\sum_{t\ne0}W_p(t)^2
=
\frac{1884148449510349578217155275110311689262296542991882773}
{2113347884056513092346317933941934325833334102578459002880000}
}
\]
and numerically
\[
8.915467556121325\times10^{-7}
=0.08457569142438935\,n^{-2}.
\]
Also
\[
W_p(T)=\frac{15664729285687029253631251}{226118075995020426583060094400},
\qquad nW_p(T)=0.021337244263912168.
\]

The A02 folded-target split across the 308 oriented witnesses is
\[
m=0:204,\qquad m=1:44,\qquad m=-1:60.
\]
The A07 gcd distributions are
\[
g:\ 1\mapsto304,\ 13\mapsto4,
\qquad
h:\ 1\mapsto272,\ 13\mapsto28,\ 43\mapsto4,\ 559\mapsto4.
\]
All are units modulo \(p\), and every primitive determinant has \(v_p(D)=1\).

Regression:
experiments/a08_three_family_cross_record_audit.py

## 4. Updated frontier

The three-family test still has a Sidon cube pair-sum set and no mixed \(T\)-records. The next discriminating search is a same-level \(T\) with four or more genuinely distinct \(S=P+Q\) families, or a non-Sidon union where the pair-sum set has a superlinear intersection with its \(T\)-translate.

This is finite evidence only. It does not rule out mixed records in other families, larger parameter sets, or non-Choudhry root architectures.