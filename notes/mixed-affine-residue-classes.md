# Mixed affine residue classes in the exact four-chord count

This is an exact-energy cut for nonzero chords of any fixed integral cubic. It differs from the [common-divisor cut](large-prime-chord-cut.md), since neither residue class has to be zero and the modulus can be detected from the actual pairing rather than fixed globally.

Write $v_i=P(a_i)-P(b_i)\ne0$ for the four ordered values, and use the equality $v_1-v_2=v_3-v_4=t$. For each specified first pair and nonzero $t$, after choosing a positive integer $g\mid t$ allow at most $J$ prescribed residue classes $\gamma\bmod g$ for both partner values. The list can depend on all four visible endpoints and $g$, not on the hidden pair. Suppose every allowed class has at most $K$ actual ordered nonzero chords of $A$ in it. Then the corresponding exact subcount is
\[
       O_{P,\eta}\big(M^\eta(1+JK)n^4\big).\tag{1}
\]
In particular when $JK\le M^{o(1)}n$ this cut gives the desired $M^\eta n^5$ scale without absorption.

To prove (1), the $t=0$ tuples have $v_1=v_2$ and $v_3=v_4$, so they cost $O(M^\eta n^4)$ by the nonzero chord divisor bound on each pair. For $t\ne0$ fix the four visible endpoints. There are only divisor-many $g\mid t$, since $0<|t|=O_P(M^3)$. For each of its at most $J$ specified partner residue classes, choose the first hidden chord in at most $K$ ways. Its partner's exact nonzero value is then determined; it has at most $M^{o(1)}$ endpoint realizations, and it automatically lies in the same residue class. Summing over all at most $n^4$ visible quadruples proves the claim.

As an immediate application, all collisions in which the four signed values are congruent modulo **some** positive integer $g$, and that affine residue class contains at most $n$ actual chords, are removed unconditionally. Choose the once-visible residue class as the single partner label. Three values already force the fourth into their class. Another useful label is the negation of the visible class or a prescribed shift depending on the first block; none is restricted to a common zero residue. The corresponding branch with a highly populated affine residue class, or with too many possible partner residue labels, does not follow from (1).
