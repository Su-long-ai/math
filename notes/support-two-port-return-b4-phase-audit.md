# A return-Sidon colour alone does not pay the shared two-port fourth trace

**Independent spectral audit; not a genuine cubic counterexample.** The [return-Sidon fourth moment](https://github.com/Su-long-ai/math/blob/34291d3b793c1a54f1caa0635cfa1daf18ef390d/notes/integrator-return-sidon-fourier-moment.md) is correct for a single Fourier sum of return coefficients. The [original weighted two-port operator](https://github.com/Su-long-ai/math/blob/9904ef8b8ae49c4be3c8bbb20ea2f17f91e89da1/notes/c04-trivial-frequency-split-and-same-frequency-no-go.md) involves \(\operatorname{Avg}_{\xi,\chi}\|X_{\xi,\chi}DY_{\xi,\chi}\|_{HS}^4\) on the same spectrum. Unless the insertion produces a single return-labelled Fourier sum before that product, identifying an original additive frequency with the return coordinate is not by itself enough: two diagonal one-port fourth moments can have a polynomially larger common nontrivial-frequency product. We give an exact obstruction and a higher-order thinning that repairs it on a genuine common-boundary return fan **conditional** on the still-open operator placement and original mass transfer. Neither conclusion adds a frequency or replaces either prime or any row weight.

## 1. Two disjoint Sidon ports, with all-distinct centres, still concentrate together

For an odd prime \(\ell\), set
\[
   s_i=2\ell i+(i^2\bmod\ell),\quad 0\le i<\ell,
   \qquad \mathcal S=\{s_i\}.
\]
This is an integer directed-difference Sidon set. Equality of two differences forces equality of the index differences, because the difference of their low digits has absolute value less than \(2\ell\). Reducing modulo \(\ell\) then gives equality of the index sums modulo \(\ell\), unless the common difference is zero. The indices lie in one full residue interval, so each nonzero difference determines its ordered index pair. Choose a prime \(p\) much larger than \(\ell^4\); the whole set remains Sidon over \(\mathbb F_p\) as its width is less than \(2\ell^2\). Split it into disjoint subsets \(A,B\) of comparable size. With unit positive coefficients put
\[
            X(\xi)=\sum_{a\in A}e_p(\xi a),\qquad
            Y(\xi)=\sum_{b\in B}e_p(\xi b).
\]
Each one's exact fourth average is \(O(\ell^2)\). Every directed cross difference \(a-b\) also has fibre one, and each crossed sum \(a+b\) has fibre one (no swapping across the disjoint ports). Nevertheless for all \(1\le\xi\le c p/\ell^2\), with a sufficiently small absolute \(c\), the phases of both sums lie in the same small arc, so \(|X(\xi)|,|Y(\xi)|\gg\ell\). Hence
\[
             \frac1p\sum_{\xi\ne0}|X(\xi)Y(\xi)|^4\gg \ell^6,
 \qquad
       \left(\frac1p\sum |X|^4\right)\!\left(\frac1p\sum|Y|^4\right)
                         \ll\ell^4.
\]
A constant multiplicative label on both ports leaves the discrepancy unchanged after character averaging. It occurs on nonzero additive frequencies, not the already-paid joint trivial term.

Give each term \((a,b)\) in the product its own center. For its \(N=|A||B|\asymp\ell^2\) distinct combined labels \(a+b\), all pair sums have width \(O(\ell^2)\), so their ordered additive collision count is \(\gg N^4/\ell^2\asymp\ell^6\). At most \(O(N^2)\) collisions repeat a center: if repetition reaches both sides the other label is determined; if repeated on one side, fix that label and one more and again the fourth label is determined. Thus this model's obstruction is predominantly all-distinct-center. Its total trivial-frequency contribution to the normalized fourth average is \(N^4/p\ll\ell^4\) at the indicated scale. This is a model for the proposed abstract implication only; no actual cubic walk representation, native row weight distribution, or scalar excessive input is asserted.

## 2. A \(B_4\) return refinement handles the actual common frequency, if placed

A \(B_4\) set has all equal four-sums trivial as multisets, allowing repeats. Any \(L\)-element subset of \(\mathbb F_p\), \(p>4\), has a \(B_4\) subset of size \(\gg L^{1/7}\). To extend a currently \(B_4\) subset of size \(k\), a new offending equality of four-sums must include the new value \(x\) with unequal multiplicities after cancellation; equal multiplicity would leave an already excluded shorter-sum equality (pad both sides with the same old value). So a forbidden \(x\) satisfies \(j x\) equal to a signed sum of at most seven old values with \(1\le |j|\le4\). There are \(O(k^7)\) possibilities, each forbidding at most one name, and the greedy count follows. For a genuine common-boundary physical return fan with distinct order-\(m\) coefficients on \(L=n^{\gamma/16-o(1)}\) arms, apply this extraction to the **original full distinct coefficient list**, not after a separate Sidon thinning. It leaves \(n^{\gamma/112-o(1)}\) true arms, all of the same fixed order and with the same common lower germs and original phase/root decorations. No statement about their probability mass is entailed by their cardinality.

For arbitrary unequal complex coefficients \(c_a\) on a \(B_4\) set, exact finite-group orthogonality yields
\[
     \frac1p\sum_\xi\left|\sum_ac_ae_p(\xi a)\right|^8
                   \le 4!\left(\sum_a|c_a|^2\right)^4 .
\]
The matching four-tuples differ by at most \(4!\) permutations, for which the coefficient product is the product of the four squared magnitudes. Thus for two ports whose additive characters are **already** on these labels (allowing conjugate signs), and whose coefficient functions share such a \(B_4\) list,
\[
     \frac1p\sum_\xi |F_1(\xi)F_2(\xi)|^4
                 \le 24\,\left(\sum|c_1|^2\right)^2
                          \left(\sum|c_2|^2\right)^2
\]
by Hölder. This treats true shared frequency, without multiplying separate one-port averages. If the ports lie on disjoint subsets of that list and both contribute with positive additive sign, equality of two combined sums is coordinatewise trivial: for each port its pair of labels must match as a multiset. The corresponding constant is then at most \(4\), with the same product of squared energy sums. Fixed unit character factors on genuine labels may be absorbed into the coefficients; this does not give frequency-by-frequency Hilbert–Schmidt decay for an unrelated native operator.

## 3. Precise interface

For a single linear return-labelled Fourier sum the original Sidon fourth identity already suffices. For a direct common-frequency product of two port sums the \(B_4\) repair is a sufficient strengthening, or a truly physical same-frequency transversality estimate can replace it. None of these conclusions shows that \(c_m(F_i^{-1}F_j)\) is the old physical additive voltage, proves a unitary insertion into \(XDY\), or proves that the \(B_4\) subtheta has enough original normalized weight. The exterior projector and the existing one-character Plancherel normalization are not changed. A bounded-multiplicity *nonlinear* recoding of frequencies does not identify the corresponding Fourier sums: one needs an actual equality of kernels or the stated original axial placement.

[Exact BigInt test](../experiments/check_support_two_port_return_b4.js) checks a finite prime-field Sidon two-port obstruction with predominantly four distinct centres, subtracts the actual trivial-frequency contribution exactly, and verifies the \(B_4\) Fourier counting repair in a separate finite fixture. It does not create synthetic physical cubic roots.
