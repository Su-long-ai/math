# Exact finite adversarial search for cubic eighth energy

This experiment compares structured and randomly placed sets at $n=16,24,32$, $M=n^2$. All scores are **exact equalities of four cubes against four cubes**, counting ordered endpoints. The search does not prove a maximum over all $n$-sets. In particular, a high-scoring core occupying the bottom of the ambient interval can be accounted for by root localization; it is not a witness for the fully generic residual. See [the separate asymptotic example](near-fifth-energy-without-short-ap-cover.md) for a limitation of very short progression-cover tests.

## Reproduce the runs

```sh
c++ -O3 -std=c++17 -Wall -Wextra experiments/adversarial_cubic_eighth_energy.cpp -o /tmp/cube-e8
/tmp/cube-e8 1800
```

The entire run took about 28 seconds on the execution machine. All output rows include the sorted root sets, exact total, diagonal, the two inherited classes, no common roots, and the eight-distinct count. Candidate chains have 1,800 proposals, including rejected/invalid proposals. The uniform baselines use 12 sets from a size-dependent Mersenne Twister seed $4036+n$; “random best” is selected by eight-distinct count, not by total. The six deterministic annealing seeds (in row order: total random, total AP, distinct AP, distinct no-five-AP from random, distinct no-five-AP from dense box, distinct one-AP-capped) are $n+(123,313,439,619,743,805)$. The dense non-AP starts are greedily sampled inside $[1,3n]$ with no complete five-term AP. The one-AP-capped starts are sampled inside $[1,5n]$ and every accepted set has at most $n/2+2$ roots in **any** AP of at most $2n$ terms. The outlier control keeps $3n/4$ roots from the scaled AP and appends randomly distributed roots without changing $n$.

Proposals include uniform replacements, small independent shifts and simple combinations of existing roots. This is a finite multi-start heuristic, not absence of other high score basins. The incremental score is checked by full sorted-sum regeneration during each chain. An independent Python enumeration of four-set sums and disjoint bit masks verified selected cases; in particular $549{,}504$, $9{,}301{,}248$ and $565{,}632$ for the rows below.

## Results

“Complete AP” is the longest ordinary progression **all of whose terms are in** the set. “One/two cover” is the maximum number of roots covered by one/two integer APs of **at most $2n$ terms each**, with arbitrary step and missing terms allowed. The latter is an exact finite computation, not a greedy statistic; the two windows may overlap.

| $n$ | family | total eighth moment | nonpermutation | eight-distinct | longest complete AP | one/two cover |
|---:|:---|---:|---:|---:|---:|:---|
| 16 | scaled AP | 1,971,440 | 673,024 | 76,032 | 16 | 16/16 |
| 16 | shifted AP | 1,315,408 | 16,992 | 10,368 | 16 | 16/16 |
| 16 | random-best 12 | 1,299,568 | 1,152 | 1,152 | 3 | 6/11 |
| 16 | random-seeded total climb | 1,585,504 | 287,088 | 11,520 | 4 | 8/12 |
| 24 | scaled AP | 12,773,464 | 5,759,728 | 1,430,784 | 24 | 24/24 |
| 24 | shifted AP | 7,124,904 | 111,168 | 89,856 | 24 | 24/24 |
| 24 | four macroscopic clusters | 7,038,152 | 24,416 | 11,520 | 6 | 6/12 |
| 24 | inverse cube of modular interval | 7,018,056 | 4,320 | 3,456 | 3 | 8/13 |
| 24 | random-best 12 | 7,014,888 | 1,152 | 1,152 | 3 | 7/12 |
| 24 | random-seeded total climb | 7,484,400 | 470,664 | 13,824 | 4 | 9/15 |
| 24 | dense-no5 distinct climb | 9,380,728 | 2,366,992 | 549,504 | 4 | 23/24 |
| 24 | one-AP-capped distinct climb | 7,059,336 | 45,600 | 17,280 | 4 | 12/22 |
| 24 | scaled AP with outliers | 8,705,624 | 1,691,888 | 187,776 | 18 | 18/22 |
| 32 | scaled AP | 48,512,168 | 25,622,728 | 9,301,248 | 32 | 32/32 |
| 32 | shifted AP | 23,265,280 | 375,840 | 327,168 | 32 | 32/32 |
| 32 | four macroscopic clusters | 22,949,904 | 60,464 | 40,320 | 8 | 8/16 |
| 32 | inverse cube of modular interval | 22,898,752 | 9,312 | 6,912 | 3 | 7/13 |
| 32 | random-best 12 | 22,891,744 | 2,304 | 2,304 | 3 | 6/11 |
| 32 | random-seeded total climb | 24,745,336 | 1,855,896 | 33,408 | 4 | 12/20 |
| 32 | dense-no5 distinct climb | 28,716,360 | 5,826,920 | 1,965,312 | 4 | 31/32 |
| 32 | one-AP-capped distinct climb | 25,998,232 | 3,108,792 | 565,632 | 5 | 18/29 |
| 32 | scaled AP with outliers | 30,365,360 | 7,475,920 | 1,449,216 | 24 | 24/27 |

The scaled AP and dense interval agree exactly by dilation. Neither total nor eight-distinct AP-seeded annealing improved it in these runs. At $n=24$ and $32$, the no-five-AP dense starts improved from $54{,}144$ and $487{,}296$ eight-distinct collisions to $549{,}504$ and $1{,}965{,}312$, respectively. The one-AP-capped optimizations are distinct controlled runs, not merely evaluation after the fact.

The finite observation is that forbidding **complete** five-term APs does not enforce poor eighth energy: the $n=24$ no-five-AP run retained $38.4\%$ of the AP's genuine count. But these strong sets were still almost completely contained in an **efficient gapped progression**. The one-window cap reduced the best observed fraction to $1.21\%$ and $6.08\%$ at $n=24$ and $32$, and a pair of windows still covered most roots. No near-maximal uncovered shape was found; the data do not prove that one cannot exist, and do not contradict long ambient-cover estimates. Moreover a cover is not sufficient for high energy: the translated/shifted and scaled APs have identical cover, but quite different cube energies.

## Exact padding audit

For a multiset $\alpha$ of size $k$, write $W_k(\alpha)=k!/\prod_r\alpha_r!$. Cancel the entire common multiset of two colliding four-multisets. Their resulting disjoint cores $\alpha,\beta$ have equal cube sums and equal size $k\in\{0,2,3,4\}$; $k=1$ is impossible by injectivity of cubing. Conversely each pair of such cores extends uniquely by a common padding multiset $\gamma$ of size $4-k$, with ordered weight $W_4(\alpha+\gamma)W_4(\beta+\gamma)$.

For $k=3$ and all six core roots distinct, padding by a root outside them contributes $16W_3(\alpha)W_3(\beta)$ and padding by any of the six core roots contributes half that. Thus the factor on each fully distinct ordered core is **$16(n-3)$**, not $16n$. More generally the factor is $16\sum_r(1+m_r)^{-1}$ where $m_r=\alpha_r+\beta_r$ counts total multiplicity in the disjoint core.

For $k=2$, let $d_r=(1+m_r)^{-1}$ and $e_r=[2(m_r+1)(m_r+2)]^{-1}$. Padding by two distinct $r,s$ contributes factor $144d_rd_s$ over the ordered core count; padding twice by the same $r$ contributes $144e_r$. When the four core roots are all distinct,
\[
 \sum_r d_r=n-2,\qquad \sum_r d_r^2=n-3,
 \qquad \sum_r e_r=n/4-2/3 .
\]
Hence the exact padding factor is **$72n^2-324n+408$**. In the experiment, at $n=32$ the random-seeded total objective gained $1{,}855{,}896$ nonpermutation collisions, of which $1{,}530{,}432$ were $k=2$ and $284{,}160$ were $k=3$. Thus $97.77\%$ of the gain was inherited, and only $33{,}408$ were eight-distinct. The unfiltered objective is a poor proxy for the generic residual.

## Exact affine orbit of a fixed shape

For selected roots, the optional command
```sh
/tmp/cube-e8 --affine-shape M ROOT1 ROOT2 ...
```
exhausts all positive integer affine presentations of that **one** shape inside $[1,M]$. Normalize its indices by subtracting the minimum and dividing by their difference gcd, obtaining integer $I$ with min zero and span $R$. A presentation is $a_i=r+dI_i$, $r,d>0$. Its energy only depends on $t=r/d$, in lowest terms; admissibility is $r+dR\le M$. A disjoint pair of four-sets has moments $H_1,H_2,H_3$ of its index defect. It contributes exactly at the positive rational roots of $3H_1t^2+3H_2t+H_3=0$, enumerated by the integer discriminant or the linear root. A vanishing polynomial contributes at every shift. This is exhaustive in the stated affine orbit, not over changing shapes.

| shape | $M$ | normalized span | exact unique best $t$ | eight-distinct at best | invariant at all $t$ |
|:---|---:|---:|:---|---:|---:|
| interval shape, $n=24$ | 576 | 23 | $1$ | 1,430,784 | 89,856 |
| dense-no5 winner, $n=24$ | 576 | 50 | $1$ | 549,504 | 4,608 |
| one-AP-capped winner, $n=24$ | 576 | 131 | $17$ | 17,280 | 0 |
| interval shape, $n=32$ | 1,024 | 31 | $1$ | 9,301,248 | 327,168 |
| dense-no5 winner, $n=32$ | 1,024 | 67 | $1$ | 1,965,312 | 11,520 |
| one-AP-capped winner, $n=32$ | 1,024 | 148 | $2$ | 565,632 | 1,152 |
| inverse-cube lift shape, $n=32$ | 1,024 | 1,008 | $1$ | 6,912 | 0 |
| scaled AP with outliers shape, $n=32$ | 1,024 | 954 | $4$ | 1,449,216 | 89,856 |

With minimum index zero, $t\le0$ is not a positive-root presentation; $0<t<1$ nevertheless includes negative shifts relative to the origin of the usual interval indexed from one. The interval's best $t=1$ is origin **alignment**, not monotonicity in the offset: the shifted AP has $t=1/n<1$ and much fewer collisions. The three strongest tested shapes maximize at low integer shift, but the capped $n=24$ shape maximizes at $17$; no universal offset claim follows.

The positive-scale option uses the input shape's orientation. To test the opposite orientation, feed the reflected input $M+1-a_i$ to the same command. The reflected dense-no5 shapes at $n=24,32$ have unique best offsets $t=5,4$ with $183{,}168$ and $1{,}368{,}576$ eight-distinct collisions. The reflected capped $n=32$ shape has best $t=6$ with $194{,}688$. All three are below their original-orientation affine maxima.
