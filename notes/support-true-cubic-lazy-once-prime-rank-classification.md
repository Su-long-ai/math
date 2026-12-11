# A dense once-prime near-unit bank forces one true rank-two score host

**Support result; unrestricted eighth moment OPEN.** This is an inverse/classification on a supplied dense primitive bank at the rank-two precision, not a claim that an arbitrary sparse input supplies that bank. It does not derive an upper on the scalar eighth moment from the rank-two case itself.

Let (Bsubset[-M,M]capmathbb Z), (m=|B|), (Mle m^{O(1)}), and let (f) be a fixed integral cubic. Put (F(	heta)=sum_{xin B}e(f(x)	heta)), (phi=F/m). Suppose a fixed positive fraction of all primes (qasymp P=m^{b+o(1)}), (b>0), admit a nonzero (a_qmod q) for which
[
                  |phi(a_q/q)|ge 1-eta,qquad eta=m^{-a+o(1)},quad a>0.
]
For every fixed (epsilon>0), there is an integer generalized arithmetic progression containing the scores of all but (O(m^{1-c})) of the original **raw roots**, with fixed displayed rank (r) and coefficient volume
[
             Vll P,eta^{r/2}m^epsilon .
]
Here (c>0) and the implicit constants can depend on the fixed exponent margins. The rank is at most the greatest integer not exceeding (2b/a), with the auxiliary parameter sufficiently small. Rank zero is impossible for large (m), since a single score has at most three raw roots. There is no imported assumption that the cross-modulus choices or the omitted roots are the same.

## 1. A signed lazy integer return, not a residue return or iid four-root step

For independent uniform true (x,yin B) write (v=f(x)-f(y)). Let (
u_1,ldots,
u_N) be iid with probabilities (1/2) at zero and (1/4) each at (pm1), independently of (N) iid true chords (v_i). The return, **for the fixed word** (v), is the mass at zero of (S(v)=sum_i 
u_i v_i). It is also the maximal atom: the Fourier transform of the fixed-word walk is nonnegative at every angle, as every factor is ((1+cos(2pi v_i	heta))/2). Averaged over the actual draws these factors multiply to (((1+|phi(	heta)|^2)/2)^N).

The function (delta(	heta)=|e((f(x)-f(y))	heta)-1|_{L^2_{x,y}}) satisfies (delta(	heta)^2=2(1-|phi(	heta)|^2)) and (delta(j	heta)le jdelta(	heta)) by telescoping at the same pair of true roots. Let (L=lceil(log m)^2ceil) and (N=lfloor (100 L^2eta)^{-1}floor). At each good prime the (L) residues (j a_q), (1le jle L), are distinct because (a_q) is primitive and (q>L); each gives a positive fixed lower bound for the averaged lazy transform. Cyclic Fourier inversion, **retaining the remaining nonnegative factors**, gives
[
              {mathbb E}_{v},{mathbb P}_{
u}{qmid S(v)}gg L/P.
]
Average only over the actual good primes, a set of size (gg P/log P). Any fixed nonzero integer (S(v)), whose absolute value is at most (O_f(NM^3)=m^{O(1)}), can be divisible by at most (O(1)) of them. Splitting this event directly from exact zero yields
[
 {mathbb E}_{v},{mathbb P}_{
u}{S(v)=0}gg L/P-O(log P/P)gg L/P .
]
Consequently at least a fixed constant times (L/P) of all words have exact concentration at least a fixed constant times (L/P). This does not assert that the integers (S) typically have no bank divisor; the displayed nonzero alias bound is exactly what is subtracted. The same argument applies to any bank of (K) comparable polynomial-sized distinct moduli and multiplicity bound (D) on the number dividing any such nonzero integer, provided (L/Pgg D/K), (L<q), primitive units, and (L^2eta) is still polynomially small. If (L) is not subpower, keep the loss (L^{r-1}) explicitly in the volume bound.

## 2. Uniform population transfer without assuming anything about the output generators

Use only the rank, volume and exceptional-count parts of [Tao--Vu, *A sharp inverse Littlewood-Offord theorem*, arXiv:0902.2357v2, Theorem 1.10 and Section 2](https://arxiv.org/pdf/0902.2357v2), with fixed lazy density (1/2) in the torsion-free group (mathbb Z). Choose (k=lfloor N^{1/2-s}floor), (s>0) sufficiently small and fixed. Choose (d>rac{b}{a(1/2-s)}) with a strict margin, so the good-word return meets the hypothesis (C_0 k^{-d}) for all large (m); choose (s) small enough that (d=lfloor 2b/afloor+1) still works. For every good word the theorem gives a proper symmetric progression (Q) of rank (le d-1) with volume (ll (P/L)k^zeta) for arbitrarily small fixed (zeta>0), and at most (O(k^2log k)) word misses in (Q_{1/k}). Drop any inactive coordinates of (Q_{1/k}). For its remaining rank (r), the product of integer lengths gains a factor (ll_d k^{-r}), so its volume is (ll Peta^{r/2}m^epsilon). This argument **does not use or require a restriction on the final progression's steps in terms of the sampled entries**.

To transfer from one adaptive word to the underlying true distribution, there are only (m^{O(1)}) different possible traces of these bounded rank, polynomial-volume progressions on the actual score differences (D_B={f(x)-f(y):x,yin B}). Here is a parameter-space proof that does not need a height bound on the strides. The coordinate lengths range over at most (m^{O(1)}) possibilities. Fix one length list of rank (j). For each (tin D_B) and each coefficient tuple (u) in that box, membership through (u) tests the affine hyperplane (z+ucdot g=t) in (mathbb R^{j+1}). Every collection of these hyperplanes passing through a parameter point is determined by a subcollection of at most (j+1) having the same intersection flat. This follows by choosing independent normals from equations that are consistent at that point; every hyperplane containing the intersection also contains the point. Allow the empty collection. The number of hyperplanes is at most (|D_B|) times the box volume, polynomial in (m); hence so is the number of traces. The elementary proof includes repeated hyperplanes, repeated scores and thin boxes. Counting all real parameter points is safe although the actual theorem supplies integer strides.

If the population true-chord miss rate of some trace is at least (N^{-s}), the probability that the iid word sees at most (O(k^2log k)) misses is at most (exp(-c_s N^{1-s})) by a binomial lower-tail bound: the threshold is (O(N^{1-2s}log N)=o(N^{1-s})). The union bound is (o(L/P)), not just (o(1)). One good word therefore has a progression with actual chord miss rate (<N^{-s}). Average over the second true root to obtain one actual (y_0) whose translate (f(y_0)+Q_{1/k}) contains all but (mN^{-s}) original raw roots. There is no random conditioning on the selected trace and no assumed injectivity of the polynomial on the original alphabet.

## 3. Exactly rank two at the generic critical precision, on the true extremal set

Let (T=T_8(B)), (W=m^8/T), and suppose (B) is ratio-extremal for (T_8(C)/|C|^5) among its subsets. Assume (T=m^{5+delta+o(1)}), (delta>0). For the subset (B') received above, (|B'|=(1-o(1))m); (operatorname{vol}(4Q_{1/k})ll_r V) and Cauchy on genuine four-score sums give (T_8(B')gg_r m^8/V). Since (T_8(B')le T), this forces (Vgg_r W). If (r=1), the [verified ratio-extremal progression obstruction](../checkpoints/original-robust-modular-progression-four-root-receiver.md#sharper-ordinary-progression-obstruction-on-a-true-ratio-extremal-input) also gives (Vge m^{3+3delta-o(1)}). This uses the genuine hereditary comparison by applying Minkowski to the omitted true subset, followed by the rank-one raw inverse and true raw projection bound. It is not valid for an arbitrary selected set with no hereditary hypothesis.

Suppose the once-prime precision is (etale (W/P)m^{o(1)}), and (P=m^{b+o(1)}) with
[
                     3-delta<b<3+7delta
]
by fixed positive margins. Larger deficits can be imposed in the hypotheses if necessary so that (eta) is still a fixed inverse power. For (r=1), the upper (Vle (PW)^{1/2}m^{epsilon+o(1)}) contradicts the hereditary lower. For (rge3), the upper (Vle W(W/P)^{1/2}m^{epsilon+o(1)}) contradicts (Vgg W). Thus (r=2) exactly and
[
                   Wll Vll W,m^{epsilon+o(1)}.
]
In the same exponent range a deficit smaller than (W/P) by any fixed power also excludes rank two. At the critical power itself this only classifies a supplied bank; it does not pay arbitrary rank-two occupancy. The earlier [diffusive modular obstruction](../checkpoints/original-robust-modular-progression-four-root-receiver.md) remains stronger at the logarithmic threshold. None of these implications supplies near-unit (1-m^{-a}) from the previously verified moderate or fixed-relative amplitude statements.

**Finite independent regression.** [Actions 48798301959/job 150029214176](https://github.com/Su-long-ai/math/actions/runs/48798301959/job/150029214176), on the [actual pure and nonpure cubic experiment](../experiments/support-true-cubic-lazy-inverse-bernoulli.mjs), exhausts respectively 3,125 and 625 genuine common-anchor words, checks the zero maximal atom and the exact average by integer polynomial convolution, then uses an independently averaged genuine iid chord law for Jensen. In both cases the finite-grid exact return comparison is wrapped only above (Nmax|f(x)-f(y)|), so there are no nonzero aliases. Those grids verify normalization and three finite inequalities, not the analytic dense-bank theorem, population transfer or existence of such a bank.
