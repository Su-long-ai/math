# The C01 shared-frequency Gram with a genuine fixed nonzero native carry

**Scope.** This extends the *conditional-state Fourier receiver* of [C01 checkpoint 12](https://github.com/Su-long-ai/math/blob/57ae727e/checkpoints/c01-full-frequency-fixed-delta-scaled-gram.md) to a prescribed native shift \(T_0\), possibly nonzero, of its two physical input rows. It does not assert that the original scalar source already supplies this shifted Fourier kernel or forces local center alignment in a parallel closed chain.

Let \(p>3\) be good, \(P\) a cubic with leading coefficient \(a\ne0\) modulo \(p\), and \(b\) its quadratic coefficient. Put \(\varpi(X)=3aX^2+2bX\), \(S(x,y)=P(x)+P(y)\), \(V(x,y)=\varpi(x)+\varpi(y)\). Retain exactly the C01 Fourier packet \(L_g(\gamma,r,s)\) on the actual ordered chord score row \(g\), but use the shifted physical conditional-state matrix
\[
 e_p(\gamma g)\,L_g(\gamma,r,s)L_{g-T_0}(\gamma,s,r).
\tag{1}
\]
No normalization of (1) is imposed without an original physical source. An arbitrary given base weight \(\omega_e\) may be attached to each actual four-root state \(e=((x,y),(x',y'))\) in rows \(g,g-T_0\). Compare it to \(e'=((u,v),(u',v'))\) in \(h,h-T_0\) with the **same** \(T_0\), \(h=g-\delta\), and the already genuine shared-frequency scaling \((r,s)\mapsto(\lambda r,\lambda^{-1}s)\). Use the actual alternate pairs
\[
 U_0=(x,y'),\quad V_0=(y,x'),\quad U_1=(u',v),\quad V_1=(v',u).
\]

The genuine \(\gamma\) identity is
\[
 g-h-P(x)-P(x')+P(u)+P(u')=0
 \quad\Longleftrightarrow\quad S(U_1)=S(V_0),
\]
using only the unprimed row identities \(P(x)-P(y)=g\), \(P(u)-P(v)=h\). The remaining row equations now read
\[
 S(U_0)-S(V_0)=S(V_1)-S(U_1)=T_0.
\]
Thus the two fixed native scores are
\[
 S(U_1)=S(V_0)=C_-,\qquad S(V_1)=S(U_0)=C_+=C_-+T_0 .
\tag{2}
\]
The unchanged shared \(r,s\) orthogonalities give \(V(U_0)=\lambda V(V_1)\), \(V(U_1)=\lambda V(V_0)\), and hence
\[
 V(U_1)V(V_1)=V(U_0)V(V_0)=K.
\tag{3}
\]

At any fixed \(h\), writing \(P(v)=X\) forces the four individual score values \(X,C_--X,X+h,C_+-X-h\). The C01 pole valuation proof is unchanged with the two possibly distinct constants \(C_-,C_+\). A curve must have \(X\) nonconstant; at a pole both pair potential values have pole order \(2\,\mathrm{ord}_{\rm pole}(X)/3\), since two leading cubic opposite slopes cannot have their squares cancel (would require a ratio with cube and square both \(-1\)). This contradicts fixed product \(K\), including \(K=0\). Thus Bézout gives at most \(108\) residue outputs, backwards as well. For the all-\(\delta\) union, each known pair score permits \(O(n)\) true ordered pairs on a globally score/root-injective bank, and fixed score/potential permits at most six residue lifts. At \(K\ne0\) choose one pair with its score, then the product fixes the other potential; at \(K=0\) one of the two potentials is zero and hence that pair is divisor-free finite. The forward and reverse physical degrees are \(O(n)\), uniformly in the prescribed \(T_0\), including all scalings and all \(\delta\). These statements are for actual distinct bank lifts; a known extra lift bound can instead be retained explicitly.

For original atom weights with \(\omega_e\le n^{-2}\), the same nonforced-scaling Schur estimate is \(O(n^{-1})\). One may take orthogonal sum over \(T_0\) **only where the actual comparison preserves \(T_0\)**. Without that equality, \(S(V_1)\) is not fixed by (2), so the preceding absolute all-row degree does not follow by silently adding a second score projector.

**Possible native word typing and actual missing equation.** If \(p\) is the original prime of two genuine parallel paths, their level in the original anchor graph is divisible by \(p\); for each one its original reciprocal atom can use the score row of its physical witness chord. Pairing the corresponding witness chords gives a state in rows \(g,g-T_0\), where \(T_0\) is the reduction of the genuine common vertical integer displacement. Its natural paired-atom geometric weight \(\sqrt{b_e b_{e'}}=1/(n^2\sqrt{N_g N_{g-T_0}})\) then meets the cap, with no claim that a different old source normalizes this way. But the shared local center \(C_-\) in (2) is an **additional orthogonality output** of (1). A closed actual parallel word has successive centers \(C^-_j=P(v'_j)+P(u_j)\) and at most the telescoping identity \(\sum_j(C^-_{j+1}-C^-_j)=0\); it does not force their consecutive equality. Thus the new typed algebra removes a restriction \(T_0=0\) of the receiver when its precise packet is present, not the requirement of placing the old centered source in that receiver.

The [finite regression](../experiments/check_c01_shifted_row_gram.mjs) gives an actual eight-distinct-root nonzero \(T_0=7\pmod{17}\) example with fixed two different centers, the exact common Fourier phase for all variables, and a genuine private parallel-prefix pair with four different native vertical centers despite a common exact displacement.

## Carry drift tied to an actual row difference

A slightly wider **conditional** receiver tolerates a prescribed bounded-degree native polynomial drift
\[
 T_{\rm out}=T_{\rm in}+G(\delta),\qquad \delta=g-h,
\tag{4}
\]
provided for a linear \(G(s)=A+bs\) one has \((1+b)^2\ne-1\) in the field. This can describe an actually fixed second-row difference \(\delta'=A\) with arbitrary first-row \(\delta\), since \(T_{\rm out}-T_{\rm in}=\delta'-\delta\) (slope \(b=-1\)). It does not add (4) to any unsupported original comparison.

Orthogonality still fixes the actual \(S(U_1)=C_-\). Fix one such true \(U_1=(u',v)\) in \(O(n)\) ways. If its potential is not zero, (3) fixes the potential of \(V_1=(v',u)\). These latter roots obey
\[
 P(v')+P(u)=C_-+T_{\rm in}+G\big(g+P(v)-P(u)\big)
\]
and the fixed quadratic potential equation. On a positive-dimensional common component, both \(v',u\) have the same genuinely positive pole order (from the potential equation, neither is constant) and their leading ratio is \(\pm\sqrt{-1}\). If \(G\) has degree at least two the highest pole order of \(G(g+P(v)-P(u))\) is strictly larger than either cubic pole and cannot cancel. If \(G\) is linear, leading cancellation requires \(1+b=\pm\sqrt{-1}\), the excluded case. Constant \(G\) is immediate. Bounded-degree Bézout again gives bounded \(V_1\) fibres for each chosen \(U_1\), including zero potential. When \(K=0\) and \(V(U_1)=0\), there are only six \(U_1\)'s; without knowing the other potential, choose \(u\) and use the cubic equation for \(v'\), again \(O(n)\). Reverse degree follows by reversing the drift, \(G_{\rm rev}(\delta')=-G(-\delta')\), with the same restrictions. Thus the all-\(\delta\) bound still holds. The exceptional slopes may indeed share a line in the complete potential-zero conic for pure cubes; they are not discarded by falsely treating every conic as geometrically irreducible.

This is still a receiver for the genuine **shared** frequencies, not a means of acquiring the \(\gamma\) phase independently from a local carry. For example if a physical comparison shares its whole second chord and its first tail, then it trivially has the \(\gamma\) center equality, but on the original same-exact-scalar layer the first score and tail already recover the same first chord, making that the repeated state rather than a new off-diagonal lower.
